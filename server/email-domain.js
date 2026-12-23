import { Resolver } from 'node:dns/promises'

// Public servers, because Node cannot always read the system's DNS settings on Windows.
const resolver = new Resolver({ timeout: 1_000, tries: 1 })
resolver.setServers(['8.8.8.8', '1.1.1.1'])

const missing = (error) => error.code === 'ENOTFOUND' || error.code === 'ENODATA'

async function lookUp(domain) {
  try {
    const servers = await resolver.resolveMx(domain)
    return servers.some(({ exchange }) => exchange && exchange !== '.')
  } catch (error) {
    if (error.code === 'ENOTFOUND') return false
    if (error.code !== 'ENODATA') return true
  }
  // Without mail records, mail goes to the domain's own address if it has one.
  const found = await Promise.all([resolver.resolve4(domain), resolver.resolve6(domain)].map((query) => query.then(() => true, (error) => !missing(error))))
  return found.includes(true)
}

/** Whether a domain can receive email. If DNS is slow or down, assumes it can. */
export function acceptsMail(domain) {
  let timer
  const giveUp = new Promise((resolve) => { timer = setTimeout(resolve, 1_500, true) })
  return Promise.race([lookUp(domain), giveUp]).finally(() => clearTimeout(timer))
}
