import { isValidE164 } from '@/lib/phone'
import { businessConfig } from './business'

export const trackingConfig: {
  consentCookieName: string
  googleAdsId: string
  callConversion: { enabled: boolean; label: string; delivery: 'google-tag' | 'gtm' }
} = {
  consentCookieName: 'lfs_consent_v2',
  googleAdsId: '',
  callConversion: { enabled: false, label: '', delivery: 'google-tag' },
}

export const isTrackingConfigured =
  !businessConfig.previewMode &&
  businessConfig.siteUrl === 'https://dugulasmostsos.hu' &&
  trackingConfig.callConversion.enabled &&
  /^AW-\d+$/.test(trackingConfig.googleAdsId) &&
  /^[A-Za-z0-9_-]+$/.test(trackingConfig.callConversion.label) &&
  isValidE164(businessConfig.fallbackPhoneE164)
