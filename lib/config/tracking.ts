import { isValidE164 } from '@/lib/phone'
import { businessConfig } from './business'

export const trackingConfig = {
  consentCookieName: 'lfs_consent_v2',
  // "AW-" plus digits. Empty keeps every Google script and consent control hidden.
  googleAdsId: '',
  // Optional direct conversion label; used only with googleAdsId and granted consent.
  directConversionLabel: '',
  // Separate Google call setup. Stays inactive in preview regardless of this flag.
  callConversion: { enabled: false },
}

const GOOGLE_ADS_ID_PATTERN = /^AW-\d+$/
const CONVERSION_LABEL_PATTERN = /^[A-Za-z0-9_-]+$/

export const isTrackingConfigured = !businessConfig.previewMode && GOOGLE_ADS_ID_PATTERN.test(trackingConfig.googleAdsId)

export const isDirectConversionActive =
  isTrackingConfigured &&
  !businessConfig.previewMode &&
  CONVERSION_LABEL_PATTERN.test(trackingConfig.directConversionLabel)

export const isCallConversionActive =
  isTrackingConfigured &&
  !businessConfig.previewMode &&
  trackingConfig.callConversion.enabled &&
  isValidE164(businessConfig.fallbackPhoneE164)
