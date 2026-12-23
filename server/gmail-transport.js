import SMTPConnection from 'nodemailer/lib/smtp-connection'

const GMAIL = { host: 'smtp.gmail.com', port: 465, secure: true }
const STEP_TIMEOUT = 20_000
const IDLE_LIMIT = 4 * 60 * 1000
const CHECK_AFTER = 10_000
const RETRY_WARM_AFTER = 60_000

/** Runs one SMTP step, closing the connection if it fails, drops or hangs. */
function step(connection, run) {
  return new Promise((resolve, reject) => {
    const settle = (error, result) => {
      clearTimeout(timer)
      connection.off('error', settle)
      connection.off('end', onEnd)
      if (error) reject(error)
      else resolve(result)
    }
    const onEnd = () => settle(new Error('Gmail closed the connection'))
    const timer = setTimeout(() => {
      settle(new Error('Gmail did not respond in time'))
      connection.close()
    }, STEP_TIMEOUT)
    connection.on('error', settle)
    connection.on('end', onEnd)
    run(settle)
  })
}

/**
 * Nodemailer transport that keeps one logged-in connection ready. Logging in to
 * Gmail takes about 3 seconds, so warm() lets that happen before it is needed.
 */
export function createGmailTransport(auth, server = GMAIL) {
  let ready = null // { connection, since, timer }
  let opening = null
  let warmFailedAt = -Infinity
  let loginFailed = false
  const ended = new WeakSet()

  async function open() {
    const connection = new SMTPConnection({ ...server, connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: IDLE_LIMIT + 30_000 })
    connection.on('error', () => {}) // Errors while idle are handled by 'end'.
    connection.on('end', () => {
      ended.add(connection)
      if (ready?.connection === connection) {
        clearTimeout(ready.timer)
        ready = null
      }
    })
    try {
      await step(connection, (done) => connection.connect(done))
      await step(connection, (done) => connection.login({ credentials: auth }, done))
      loginFailed = false
      return connection
    } catch (error) {
      loginFailed = true
      connection.close()
      throw error
    }
  }

  function keep(connection) {
    if (ended.has(connection)) return
    if (ready) {
      connection.quit()
      return
    }
    const timer = setTimeout(() => {
      ready = null
      connection.quit()
    }, IDLE_LIMIT)
    timer.unref()
    ready = { connection, since: Date.now(), timer }
  }

  async function take() {
    if (opening) await opening
    if (!ready) return open()
    const { connection, since, timer } = ready
    clearTimeout(timer)
    ready = null
    if (Date.now() - since < CHECK_AFTER) return connection
    // Check an idle connection before use: retrying after a failed send could duplicate the email.
    try {
      await step(connection, (done) => connection.reset(done))
      return connection
    } catch {
      connection.close()
      return open()
    }
  }

  return {
    name: 'gmail',
    version: '1.0.0',

    /** Whether the latest attempt to connect or log in failed. */
    failing: () => loginFailed,

    /** Logs in ahead of time. Never rejects; sending reports any real problem. */
    async warm() {
      if (ready || opening || Date.now() - warmFailedAt < RETRY_WARM_AFTER) return
      opening = open().then(keep, (error) => {
        warmFailedAt = Date.now()
        console.error('[contact] Could not connect to Gmail:', error.code, error.message)
      })
      await opening
      opening = null
    },

    send(mail, callback) {
      const deliver = async () => {
        const connection = await take()
        try {
          const info = await step(connection, (done) => connection.send(mail.message.getEnvelope(), mail.message.createReadStream(), done))
          keep(connection)
          return info
        } catch (error) {
          connection.close()
          throw error
        }
      }
      deliver().then((info) => callback(null, info), callback)
    },
  }
}
