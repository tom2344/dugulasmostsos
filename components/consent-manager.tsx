'use client'

import { useEffect, useRef, useState } from 'react'
import { callTrackingOrigins, isTrackingConfigured } from '@/lib/config/tracking'
import { grantTracking, readConsentCookie, withdrawTracking, writeConsentCookie, type ConsentState } from '@/lib/tracking/google'

const trackingAvailable = isTrackingConfigured
const action = 'min-h-11 rounded-md border border-line px-2 py-2 text-sm font-semibold hover:bg-mint/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'

export function ConsentManager() {
  const [availableHere, setAvailableHere] = useState(false)
  const [open, setOpen] = useState(false)
  const [custom, setCustom] = useState(false)
  const [ads, setAds] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  function startTracking() {
    if (trackingAvailable) void grantTracking().catch(() => undefined)
  }

  useEffect(() => {
    if (!trackingAvailable || !callTrackingOrigins.includes(window.location.origin)) return
    setAvailableHere(true)
    const saved = readConsentCookie()
    if (saved === 'granted') startTracking()
    if (saved === 'unknown') setOpen(true)
  }, [])

  function showSettings() {
    setAds(readConsentCookie() === 'granted')
    setCustom(false)
    setOpen(true)
    requestAnimationFrame(() => heading.current?.focus())
  }

  function closePanel() {
    const restoreFocus = document.activeElement?.closest('#suti-beallitasok') !== null
    setOpen(false)
    if (restoreFocus) requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }))
  }

  function save(choice: Exclude<ConsentState, 'unknown'>) {
    const wasGranted = readConsentCookie() === 'granted'
    writeConsentCookie(choice)
    if (choice === 'granted') startTracking()
    else if (availableHere && wasGranted) {
      withdrawTracking()
      window.location.reload()
      return
    }
    closePanel()
  }

  return (
    <>
      <button ref={trigger} type="button" className="underline underline-offset-4" onClick={showSettings} aria-expanded={open} aria-controls={open ? 'suti-beallitasok' : undefined}>Sütibeállítások</button>
      {open && (
        <section id="suti-beallitasok" role="dialog" aria-modal="false" aria-labelledby="suti-cim" className="fixed inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-40 mx-auto max-h-[55dvh] max-w-xl overflow-y-auto rounded-lg border border-line bg-canvas p-3 text-ink shadow-lg sm:p-4 md:bottom-5" onKeyDown={(event) => { if (event.key === 'Escape') closePanel() }}>
          <h2 id="suti-cim" ref={heading} tabIndex={-1} className="text-base font-bold">Sütik és hirdetési mérés</h2>
          {availableHere ? <>
          <p className="mt-1 text-sm leading-snug">Az Ön engedélyével a Google Ads méri a hirdetésből érkezett hívásokat. A hívás engedély nélkül is működik. <a className="underline" href="/adatkezeles#sutik">Részletek</a></p>
          {custom && (
            <div className="mt-3 border-t border-line pt-3 text-sm">
              <p>A szükséges beállítási süti megjegyzi a választását.</p>
              <label className="mt-2 flex items-center gap-2"><input type="checkbox" checked={ads} onChange={(event) => setAds(event.target.checked)} /> Hirdetési konverziómérés · Google Ads</label>
              <button type="button" className={action + ' mt-2 w-full'} onClick={() => save(ads ? 'granted' : 'denied')}>Beállítások mentése</button>
            </div>
          )}
          <div className="mt-3 grid grid-cols-3 gap-2">
            <button type="button" className={action} onClick={() => save('granted')}>Elfogadom</button>
            <button type="button" className={action} onClick={() => save('denied')}>Elutasítom</button>
            <button type="button" className={action} aria-expanded={custom} onClick={() => setCustom(!custom)}>Beállítások</button>
          </div>
          </> : (
            <>
              <p className="mt-2 text-sm">A hirdetési és analitikai mérés jelenleg ki van kapcsolva. <a className="underline" href="/adatkezeles#sutik">Részletek a sütikről</a></p>
              <button type="button" className={action + ' mt-3'} onClick={closePanel}>Bezárás</button>
            </>
          )}
        </section>
      )}
    </>
  )
}
