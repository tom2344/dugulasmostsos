const symptoms = [
  {
    title: 'WC visszatelik',
    description: 'A leöblítés után a víz lassan emelkedik, vagy nem folyik el teljesen.',
    hint: 'Említse meg, mikor kezdődött, és volt-e már hasonló.',
  },
  {
    title: 'Mosogatóban megáll a víz',
    description: 'A víz percekig áll a medencében, és csak lassan folyik le.',
    hint: 'Említse meg, melyik medencében van a probléma, és érintett-e a másik is.',
  },
  {
    title: 'Lassan folyik le a víz a zuhanyban',
    description: 'A víz egyre lassabban távozik, és kellemetlen szag is érződhet.',
    hint: 'Említse meg, melyik helyiségben van, és használ-e más lefolyót is a háztartás.',
  },
]

export function ProblemsSection() {
  return (
    <section id="problemak" aria-labelledby="problems-title" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto w-full max-w-[1160px] px-5 py-16 md:px-8 md:py-24">
        <div className="max-w-2xl">
          <h2 id="problems-title" className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Felismeri a tünetet?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-ink">
            Nem kell tudnia a szerelvények nevét. A tünet leírása is elég az egyeztetéshez.
          </p>
        </div>
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {symptoms.map((symptom) => (
            <li key={symptom.title} className="border-t-2 border-ink pt-6">
              <h3 className="text-xl font-semibold">{symptom.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-ink">{symptom.description}</p>
              <p className="mt-4 text-sm font-medium">{symptom.hint}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
