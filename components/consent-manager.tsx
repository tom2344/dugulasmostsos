'use client'

import { useEffect, useState } from 'react'
import useSWR from 'swr'
import { isTrackingConfigured } from '@/lib/config/tracking'
import {
  CONSENT_KEY,
  grantTracking,
  readConsentCookie,
  withdrawTracking,
  writeConsentCookie,
  type ConsentState,
} from '@/lib/tracking/google'

const SETUP_FAILED_MESSAGE =
  'A követés most nem indítható el. A telefonos hívás a közvetlen számmal működik.'

export function ConsentManager() {
  const { data: consent, mutate: setConsent } = useSWR<ConsentState>(
    isTrackingConfigured ? CONSENT_KEY : null,
    readConsentCookie,
    { fallbackData: 'unknown', revalidateOnFocus: false },
  )
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (consent !== 'granted') return
    grantTracking().catch(() => setStatus(SETUP_FAILED_MESSAGE))
  }, [consent])

  if (!isTrackingConfigured) return null

  async function acceptTracking() {
    try {
      await grantTracking()
      writeConsentCookie('granted')
      await setConsent('granted', { revalidate: false })
      setStatus('')
      setIsOpen(false)
    } catch {
      writeConsentCookie('denied')
      await setConsent('denied', { revalidate: false })
      setStatus(SETUP_FAILED_MESSAGE)
      setIsOpen(true)
    }
  }

  async function declineTracking() {
    withdrawTracking()
    writeConsentCookie('denied')
    await setConsent('denied', { revalidate: false })
    setStatus('')
    setIsOpen(false)
  }

  const isDecided = consent !== 'unknown'
  const isPanelVisible = !isDecided || isOpen

  return (
    <>
      {isPanelVisible && (
        <section
          aria-labelledby="consent-title"
          className="fixed inset-x-4 bottom-[calc(6.25rem+env(safe-area-inset-bottom))] z-50 rounded-md border border-line bg-canvas p-5 shadow-lg md:inset-x-auto md:right-6 md:bottom-6 md:max-w-md"
        >
          <h2 id="consent-title" className="text-base font-semibold">
            Hirdetési és mérési követés
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-ink">
            Google-hirdetési és mérési szkriptet csak az Ön hozzájárulásával töltünk be. Elutasítás esetén a telefonos
            hívás a közvetlen számmal működik.
          </p>
          {status && (
            <p role="status" className="mt-3 text-sm font-medium">
              {status}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={acceptTracking}
              className="rounded-md bg-lime px-4 py-2.5 text-sm font-semibold text-ink hover:bg-lime-hover"
            >
              Elfogadom
            </button>
            <button
              type="button"
              onClick={declineTracking}
              className="rounded-md border border-ink px-4 py-2.5 text-sm font-semibold text-ink hover:bg-line"
            >
              Elutasítom
            </button>
          </div>
        </section>
      )}
      {isDecided && !isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-[calc(6.25rem+env(safe-area-inset-bottom))] left-4 z-40 rounded-md border border-line bg-canvas px-3 py-2 text-xs font-medium hover:bg-line md:bottom-6 md:left-6"
        >
          Követési beállítások
        </button>
      )}
    </>
  )
}
