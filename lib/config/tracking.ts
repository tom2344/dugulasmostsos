import { isValidE164 } from '@/lib/phone'
import { businessConfig } from './business'

export const callTrackingOrigins: readonly string[] = [
  'https://dugulasmostsos.pages.dev',
  'https://dugulasmostsos.hu',
  'https://www.dugulasmostsos.hu',
]

export const trackingConfig: {
  consentCookieName: string
  googleAdsId: string
  callConversion: { enabled: boolean; label: string; delivery: 'google-tag' | 'gtm' }
} = {
  consentCookieName: 'lfs_consent_v2',
  googleAdsId: 'AW-18611915127',
  callConversion: { enabled: false, label: 't_p-CLPNgsUdEPeS7apF', delivery: 'google-tag' },
}

export const isTrackingConfigured =
  !businessConfig.previewMode &&
  callTrackingOrigins.includes(businessConfig.siteUrl) &&
  trackingConfig.callConversion.enabled &&
  /^AW-\d+$/.test(trackingConfig.googleAdsId) &&
  /^[A-Za-z0-9_-]+$/.test(trackingConfig.callConversion.label) &&
  isValidE164(businessConfig.fallbackPhoneE164)
