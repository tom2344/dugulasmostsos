const steps = [
  {
    title: 'Helyszín és tünet',
    text: 'Megadja a települést, a helyiséget és a tünetet.',
  },
  {
    title: 'Elérhetőség és díjak egyeztetése',
    text: 'Telefonon egyeztetjük a kiszállást, a várható díjat és az esetleges extra díjat.',
  },
  {
    title: 'Jóváhagyott munka',
    text: 'A munka csak az Ön jóváhagyásával kezdődik.',
  },
]

export function ProcessSection() {
  return (
    <section id="folyamat" aria-labelledby="process-title" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto w-full max-w-[1160px] px-5 py-16 md:px-8 md:py-24">
        <h2 id="process-title" className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
          Így zajlik az egyeztetés
        </h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-ink pt-6">
              <span className="flex size-9 items-center justify-center rounded-md bg-lime font-semibold text-ink">
                {index + 1}
              </span>
              <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-ink">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
