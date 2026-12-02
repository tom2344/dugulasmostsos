import { Droplets, ShowerHead, Toilet, type LucideIcon } from 'lucide-react'

const symptoms: { title: string; description: string; Icon: LucideIcon }[] = [
  {
    title: 'Visszajön a víz a WC-ben',
    description: 'A leöblítés után a víz lassan emelkedik, vagy nem folyik el teljesen.',
    Icon: Toilet,
  },
  {
    title: 'Megáll a víz a mosogatóban',
    description: 'A víz percekig áll a medencében, és csak lassan folyik le.',
    Icon: Droplets,
  },
  {
    title: 'Lassan folyik le a víz a zuhanyban',
    description: 'A víz egyre lassabban távozik, és kellemetlen szag is érződhet.',
    Icon: ShowerHead,
  },
]

export function ProblemsSection() {
  return (
    <section id="problemak" aria-labelledby="problems-title" className="scroll-mt-20 border-b border-line bg-mint">
      <div className="mx-auto w-full max-w-[1160px] px-5 py-16 md:px-8 md:py-24">
        <div className="max-w-2xl">
          <h2 id="problems-title" className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Felismeri a tünetet?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">
            Mosogatódugulás, WC-dugulás vagy eldugult lefolyó esetén nem kell tudnia a szerelvények nevét. A tünet leírása
            is elég.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {symptoms.map(({ title, description, Icon }) => (
            <li key={title} className="flex flex-col rounded-md bg-canvas p-6">
              <Icon aria-hidden="true" className="size-9 text-petrol" strokeWidth={1.75} />
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted-ink">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
