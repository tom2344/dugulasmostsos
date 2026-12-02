import Image from 'next/image'
import { CallButton } from '@/components/call-button'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="border-b border-line">
      <div className="mx-auto grid w-full max-w-[1160px] gap-12 px-5 py-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center md:gap-16 md:px-8 md:py-24">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-ink">Lefolyó-dugulás</p>
          <h1
            id="hero-title"
            className="mt-5 font-display text-5xl leading-[1.02] font-semibold tracking-tight text-balance md:text-7xl"
          >
            Dugulás a WC-ben vagy a lefolyóban?
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-ink md:text-xl">
            Mondja el, hol áll a víz, és melyik településen van a probléma. Ezek alapján lehet egyeztetni a kiszállásról
            és a várható költségről.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <CallButton placement="hero" className="sm:min-w-56" />
            <a href="#problemak" className="text-base font-medium underline underline-offset-4">
              Felismeri a tünetet?
            </a>
          </div>
          <p className="mt-8 max-w-xl border-l-2 border-ink pl-4 text-sm leading-relaxed text-muted-ink">
            Hívás előtt készítse elő: a települést, a helyiséget és azt, hogy mikor kezdődött a probléma.
          </p>
        </div>
        <figure className="relative aspect-[4/5] overflow-hidden rounded-md bg-line">
          <Image
            src="/images/chrome-drain.png"
            alt="Kerek króm lefolyórács csiszolt rozsdamentes acélból, rajta apró vízcseppekkel, meleg, semleges fényben."
            fill
            priority
            sizes="(min-width: 768px) 42vw, 100vw"
            className="object-cover"
          />
        </figure>
      </div>
    </section>
  )
}
