import Image from 'next/image'
import { Clock, ShieldCheck } from 'lucide-react'
import { businessConfig } from '@/lib/config/business'
import { CallButton } from '@/components/call-button'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-petrol text-ivory">
      <div className="mx-auto grid w-full max-w-[1160px] grid-cols-[minmax(0,1fr)] gap-12 px-5 py-12 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-center md:gap-14 md:px-8 md:py-14">
        <div className="min-w-0">
          <h1
            id="hero-title"
            className="text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Gyors és precíz duguláselhárítás
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/85 md:text-xl">
            Eldugult a WC vagy a lefolyó? Mondja el telefonon, hol a gond. Az érkezés várható idejét a helyszín és az elérhetőség alapján egyeztetjük.
          </p>
          <ul className="mt-5 space-y-2 text-sm font-semibold text-mint sm:text-base">
            <li className="flex items-center gap-2">
              <Clock aria-hidden="true" className="size-5 shrink-0" />
              Akár 2 órán belüli kiszállás
            </li>
            {/* Keep this claim preview-only until guarantee and invoicing are confirmed. */}
            {businessConfig.previewMode && (
              <li className="flex items-center gap-2">
                <ShieldCheck aria-hidden="true" className="size-5 shrink-0" />
                Garanciával és számlaképesen dolgozunk
              </li>
            )}
          </ul>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <CallButton placement="hero" className="sm:min-w-56" />
            <a href="#problemak" className="text-base font-medium text-ivory underline underline-offset-4">
              Felismeri a tünetet?
            </a>
          </div>
          <p className="mt-8 max-w-xl border-l-2 border-mint pl-4 text-sm leading-relaxed text-ivory/80">
            Hívás előtt készítse elő: a települést, a helyiséget és azt, hogy mikor kezdődött a probléma.
          </p>
        </div>
        <figure className="relative aspect-[4/3] overflow-hidden rounded-md md:aspect-auto md:h-[min(56vh,440px)]">
          <Image
            src="/images/chrome-drain.webp"
            alt="Kerek króm lefolyórács csiszolt rozsdamentes acélból, rajta apró vízcseppekkel, meleg, semleges fényben."
            fill
            priority
            sizes="(min-width: 768px) 42vw, 100vw"
            className="object-cover object-[50%_60%]"
          />
        </figure>
      </div>
    </section>
  )
}
