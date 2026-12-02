const E164_PATTERN = /^\+[1-9]\d{7,14}$/

export function isValidE164(value: string): boolean {
  return E164_PATTERN.test(value)
}

export function normalizeE164(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const compact = value.replace(/[\s()\-./]/g, '')
  return isValidE164(compact) ? compact : null
}
