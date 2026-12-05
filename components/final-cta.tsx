import { businessConfig } from '@/lib/config/business'
import { CallButton } from '@/components/call-button'

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="bg-petrol text-ivory">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-8 px-5 py-16 md:flex-row md:items-center md:justify-between md:px-8 md:py-20">
        <div className="max-w-2xl">
          <h2 id="final-cta-title" className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Mondja el, hol áll a víz.
          </h2>
          <p className="mt-4 text-lg text-ivory/85">
            {businessConfig.service.hoursText} Telefonon egyeztetjük a helyszínt és a várható díjat.
          </p>
        </div>
        <CallButton placement="final-cta" className="shrink-0" />
      </div>
    </section>
  )
}
