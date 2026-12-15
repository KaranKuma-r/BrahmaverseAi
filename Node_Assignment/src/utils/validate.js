const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(value) {
  return typeof value === 'string' && EMAIL_REGEX.test(value.trim())
}

export function cleanText(value) {
  return typeof value === 'string' ? value.trim() : ''
}
