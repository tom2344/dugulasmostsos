import { mutate } from 'swr'
import { businessConfig } from '@/lib/config/business'
import { callTrackingOrigins, isTrackingConfigured, trackingConfig } from '@/lib/config/tracking'
import { normalizeE164 } from '@/lib/phone'

export type ConsentState = 'unknown' | 'granted' | 'denied'
export type PhoneRouting = { dialNumber: string; displayNumber: string }
export const PHONE_ROUTING_KEY = 'phone-routing'
const CONSENT_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 180
const NUMBER_TIMEOUT_MS = 5000
const deniedConsent = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
} as const
const grantedConsent = { ...deniedConsent, ad_storage: 'granted', ad_user_data: 'granted' } as const

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

let trackingGeneration = 0
let grantRequest: Promise<void> | null = null

// The Google queue expects an Arguments object.
function gtagCommand() {
  window.dataLayer ??= []
  window.dataLayer.push(arguments)
}

export function readConsentCookie(): ConsentState {
  const pattern = new RegExp('(?:^|; )' + trackingConfig.consentCookieName + '=(granted|denied)(?:;|$)')
  const value = document.cookie.match(pattern)?.[1]
  return value === 'granted' || value === 'denied' ? value : 'unknown'
}

export function writeConsentCookie(state: 'granted' | 'denied'): void {
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = trackingConfig.consentCookieName + '=' + state + '; Path=/; Max-Age=' + CONSENT_COOKIE_MAX_AGE_SECONDS + '; SameSite=Lax' + secure
}

function loadGoogleTag(awId: string): Promise<void> {
  const src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(awId)
  if (Array.from(document.scripts).some((script) => script.src === src)) return Promise.resolve()

  return new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.async = true
    script.src = src
    const fail = () => {
      window.clearTimeout(timer)
      script.remove()
      reject(new Error('A Google-címke nem töltött be.'))
    }
    const timer = window.setTimeout(fail, NUMBER_TIMEOUT_MS)
    script.onload = () => {
      window.clearTimeout(timer)
      resolve()
    }
    script.onerror = fail
    document.head.appendChild(script)
  })
}

function normalizeGoogleNumber(value: unknown): string | null {
  if (typeof value !== 'string' || !/^\+?[\d\s()./-]+$/.test(value)) return null
  const digits = value.replace(/\D/g, '')
  if (value.startsWith('+')) return normalizeE164(value)
  if (digits.startsWith('00')) return normalizeE164('+' + digits.slice(2))
  if (/^06\d{8,9}$/.test(digits)) return normalizeE164('+36' + digits.slice(2))
  return normalizeE164('+' + digits)
}

function createPhoneConversionCallback(generation: number) {
  const deadline = Date.now() + NUMBER_TIMEOUT_MS
  return (formattedNumber: string, mobileNumber: string) => {
    if (generation !== trackingGeneration || Date.now() > deadline || readConsentCookie() !== 'granted') return
    const dialNumber = normalizeGoogleNumber(mobileNumber)
    const displayNumber = typeof formattedNumber === 'string' ? formattedNumber.trim() : ''
    const routing = dialNumber && normalizeGoogleNumber(displayNumber) === dialNumber
      ? { dialNumber, displayNumber }
      : null
    void mutate(PHONE_ROUTING_KEY, routing, { revalidate: false })
  }
}

async function performGrant(): Promise<void> {
  const generation = trackingGeneration
  const { googleAdsId, callConversion } = trackingConfig
  window.dataLayer ??= []
  window.gtag ??= gtagCommand
  window.gtag('consent', 'default', deniedConsent)

  if (callConversion.delivery === 'google-tag') await loadGoogleTag(googleAdsId)
  if (generation !== trackingGeneration || readConsentCookie() !== 'granted') return

  window.gtag('consent', 'update', grantedConsent)
  const destination = googleAdsId + '/' + callConversion.label
  const options = {
    phone_conversion_number: businessConfig.fallbackPhoneE164,
    phone_conversion_callback: createPhoneConversionCallback(generation),
    phone_conversion_options: { timeout: NUMBER_TIMEOUT_MS, cache: false },
  }

  if (callConversion.delivery === 'gtm') {
    window.dataLayer.push({ event: 'dugulasmost_website_call_config', destination, options })
    return
  }

  window.gtag('js', new Date())
  window.gtag('config', googleAdsId, { send_page_view: false, allow_ad_personalization_signals: false })
  window.gtag('config', destination, options)
}

export function grantTracking(): Promise<void> {
  if (!isTrackingConfigured ||
      !callTrackingOrigins.includes(window.location.origin) ||
      readConsentCookie() !== 'granted') return Promise.resolve()

  grantRequest ??= performGrant().catch(() => {
    withdrawTracking()
  })
  return grantRequest
}

export function withdrawTracking(): void {
  trackingGeneration += 1
  grantRequest = null
  void mutate(PHONE_ROUTING_KEY, null, { revalidate: false })
  window.gtag?.('consent', 'update', deniedConsent)
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=', 1)[0].trim()
    if (!/^_gcl_[a-z0-9_]+$/i.test(name)) continue
    document.cookie = name + '=; Path=/; Max-Age=0; Secure'
    document.cookie = name + '=; Path=/; Max-Age=0; Secure; Domain=' + window.location.hostname
  }
}
