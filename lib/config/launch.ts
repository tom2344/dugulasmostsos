import { isValidE164 } from '@/lib/phone'
import { businessConfig, missingCompanyFieldLabels, type BusinessConfig } from './business'
import { cityConfigs } from './cities'

const CITY_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === 'https:'
  } catch {
    return false
  }
}

export function getConfigIssues(config: BusinessConfig): string[] {
  const issues: string[] = []

  if (config.fallbackPhoneE164 && !isValidE164(config.fallbackPhoneE164)) {
    issues.push('fallbackPhoneE164 csak E.164 formátum lehet, például +36301234567')
  }
  if (config.siteUrl && !isHttpsUrl(config.siteUrl)) {
    issues.push('siteUrl csak https:// címet tartalmazhat')
  }

  const seenSlugs = new Set<string>()
  for (const city of cityConfigs) {
    if (!CITY_SLUG_PATTERN.test(city.slug)) {
      issues.push(`érvénytelen település-slug: ${city.slug}`)
    }
    if (seenSlugs.has(city.slug)) {
      issues.push(`duplikált település-slug: ${city.slug}`)
    }
    seenSlugs.add(city.slug)
  }

  return issues
}

export function getLaunchBlockers(config: BusinessConfig): string[] {
  if (config.previewMode) return []

  return [
    ...(config.siteUrl ? [] : ['siteUrl']),
    ...(isValidE164(config.fallbackPhoneE164) ? [] : ['fallbackPhoneE164']),
    ...missingCompanyFieldLabels(config.company).map((label) => `hiányzó adat: ${label}`),
  ]
}

export function assertLaunchReady(config: BusinessConfig = businessConfig): void {
  const problems = [...getConfigIssues(config), ...getLaunchBlockers(config)]
  if (problems.length > 0) {
    throw new Error(`Az indítás blokkolva van: ${problems.join('; ')}`)
  }
}
