import { mutate } from 'swr'
import { businessConfig } from '@/lib/config/business'
import {
  isCallConversionActive,
  isDirectConversionActive,
  isTrackingConfigured,
  trackingConfig,
} from '@/lib/config/tracking'
import { normalizeE164 } from '@/lib/phone'

export type ConsentState = 'unknown' | 'granted' | 'denied'
export type PhoneRouting = { dialNumber: string | null }

export const CONSENT_KEY = 'tracking-consent'
export const PHONE_ROUTING_KEY = 'phone-routing'
export const NO_PHONE_ROUTING: PhoneRouting = { dialNumber: null }

const CONSENT_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 180

const CAMPAIGN_PARAMETER_NAMES = {
  utm_source: 'campaign_source',
  utm_medium: 'campaign_medium',
  utm_campaign: 'campaign_name',
} as const

const deniedConsent = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
} as const

const grantedConsent = {
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
} as const

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

let consentGranted = false
let trackingGeneration = 0
let googleTagLoad: Promise<void> | null = null
let grantRequest: Promise<void> | null = null

// gtag.js requires the Arguments object itself, so this must stay a function declaration.
function gtagCommand() {
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push(arguments)
}

function ensureGtagQueue() {
  window.dataLayer = window.dataLayer ?? []
  window.gtag = window.gtag ?? gtagCommand
}

export function readConsentCookie(): ConsentState {
  const pattern = new RegExp(`(?:^|; )${trackingConfig.consentCookieName}=(granted|denied)`)
  const value = document.cookie.match(pattern)?.[1]
  return value === 'granted' || value === 'denied' ? value : 'unknown'
}

export function writeConsentCookie(state: 'granted' | 'denied'): void {
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${trackingConfig.consentCookieName}=${state}; Path=/; Max-Age=${CONSENT_COOKIE_MAX_AGE_SECONDS}; SameSite=Lax${secure}`
}

function loadGoogleTag(awId: string): Promise<void> {
  if (!googleTagLoad) {
    googleTagLoad = new Promise<void>((resolve, reject) => {
      const script = document.createElement('script')
      script.async = true
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(awId)}`
      script.onload = () => resolve()
      script.onerror = () => {
        script.remove()
        googleTagLoad = null
        reject(new Error('A Google-címke nem töltött be.'))
      }
      document.head.appendChild(script)
    })
  }
  return googleTagLoad
}

function readAllowedCampaignParameters(): Record<string, string> {
  const search = new URLSearchParams(window.location.search)
  const parameters: Record<string, string> = {}
  for (const [utmName, eventName] of Object.entries(CAMPAIGN_PARAMETER_NAMES)) {
    const value = search.get(utmName)
    if (value) parameters[eventName] = value.slice(0, 100)
  }
  return parameters
}

function createPhoneConversionCallback(issuedGeneration: number) {
  return (_formattedNumber: string, mobileNumber: string) => {
    // The formatted number is Google's display string and is never rendered; only a validated number reaches an href.
    if (issuedGeneration !== trackingGeneration || !consentGranted) return
    const dialNumber = normalizeE164(mobileNumber)
    if (!dialNumber) return
    void mutate(PHONE_ROUTING_KEY, { dialNumber }, { revalidate: false })
  }
}

async function performGrant(awId: string): Promise<void> {
  const generationAtStart = trackingGeneration
  try {
    ensureGtagQueue()
    window.gtag?.('consent', 'default', { ...deniedConsent, wait_for_update: 500 })
    await loadGoogleTag(awId)
    if (generationAtStart !== trackingGeneration) return

    window.gtag?.('js', new Date())
    window.gtag?.('consent', 'update', grantedConsent)
    window.gtag?.('config', awId, { send_page_view: false, allow_ad_personalization_signals: false })

    if (isCallConversionActive) {
      window.gtag?.('config', awId, {
        phone_conversion_number: businessConfig.fallbackPhoneE164,
        phone_conversion_callback: createPhoneConversionCallback(generationAtStart),
      })
    }

    consentGranted = true
  } catch (error) {
    grantRequest = null
    throw error
  }
}

export function grantTracking(): Promise<void> {
  if (!isTrackingConfigured || consentGranted) return Promise.resolve()
  grantRequest ??= performGrant(trackingConfig.googleAdsId)
  return grantRequest
}

export function withdrawTracking(): void {
  trackingGeneration += 1
  consentGranted = false
  grantRequest = null
  window.gtag?.('consent', 'update', deniedConsent)
  void mutate(PHONE_ROUTING_KEY, NO_PHONE_ROUTING, { revalidate: false })
}

export function trackPhoneClick({ placement, pagePath }: { placement: string; pagePath: string }): void {
  // A tap on the call link is only a consented interaction event. It is never reported as a completed call.
  if (!consentGranted) return
  window.gtag?.('event', 'phone_click', {
    placement,
    page_path: pagePath,
    ...readAllowedCampaignParameters(),
  })
  if (isDirectConversionActive) {
    window.gtag?.('event', 'conversion', {
      send_to: `${trackingConfig.googleAdsId}/${trackingConfig.directConversionLabel}`,
    })
  }
}
