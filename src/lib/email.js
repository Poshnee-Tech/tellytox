// Used by the Contact page form and by server/contact.js.
// Stricter than the browser's own check, which accepts addresses like "name@gmail".
const ATOM = "[A-Z0-9!#$%&'*+/=?^_`{|}~-]+"
const EMAIL = new RegExp(`^${ATOM}(?:\\.${ATOM})*@(?:[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?\\.)+[A-Z]{2,}$`, 'i')

// Common misspellings of the big providers. Many of these are real domains owned
// by someone else, so only a list can catch them.
const MISSPELLED = {
  gmail: ['gmial', 'gmai', 'gmal', 'gamil', 'gnail', 'gmaill', 'gmil', 'gmali', 'ggmail', 'gmaul', 'gmsil', 'gimail'],
  yahoo: ['yaho', 'yahooo', 'yhoo', 'yaoo', 'yahho', 'yhaoo'],
  hotmail: ['hotmial', 'hotmal', 'hotmai', 'hotnail', 'homail', 'hotmaill', 'hotmil'],
  outlook: ['outlok', 'outloo', 'outlool', 'outllook', 'oulook', 'outook'],
  icloud: ['iclod', 'icoud', 'iclould', 'icloude'],
}
const WRONG_ENDINGS = ['co', 'cm', 'om', 'con', 'cmo', 'ocm', 'comm', 'cim', 'vom', 'xom', 'cpm', 'com.com']
const COM_ONLY = ['gmail', 'icloud'] // The others also use endings like .co.uk or .fr.

function intendedDomain(domain) {
  const [label, ...rest] = domain.toLowerCase().split('.')
  const ending = rest.join('.')
  if (Object.hasOwn(MISSPELLED, label)) {
    const wrong = COM_ONLY.includes(label) ? ending !== 'com' : WRONG_ENDINGS.includes(ending)
    return wrong ? `${label}.com` : null
  }
  const provider = Object.keys(MISSPELLED).find((name) => MISSPELLED[name].includes(label))
  return provider ? `${provider}.com` : null
}

/** What is wrong with an email address, in words for the visitor; '' if nothing. */
export function emailProblem(value) {
  if (!value) return 'Please enter your email address.'
  if (!EMAIL.test(value)) return 'Please enter a valid email address, like name@example.com.'
  const at = value.lastIndexOf('@')
  const intended = intendedDomain(value.slice(at + 1))
  return intended ? `This email address looks wrong. Did you mean ${value.slice(0, at)}@${intended}?` : ''
}
