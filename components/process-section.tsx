const steps = [
  {
    title: 'Helyszín és tünet',
    text: 'Megadja a települést, a helyiséget és a tünetet.',
  },
  {
    title: 'Elérhetőség és díjak egyeztetése',
    text: 'Telefonon egyeztetjük a várható érkezést, a kiszállási díjat és a szolgáltatás várható árát. A végösszeget a munka megkezdése előtt egyeztetjük.',
  },
  {
    title: 'Jóváhagyott munka',
    text: 'A munka csak az Ön jóváhagyásával kezdődik.',
  },
]

export function ProcessSection() {
  return (
    <section
      id="folyamat"
      aria-labelledby="process-title"
      className="scroll-mt-20 border-b border-petrol bg-petrol text-ivory"
    >
      <div className="mx-auto w-full max-w-[1160px] px-5 py-16 md:px-8 md:py-24">
        <h2 id="process-title" className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
          Így zajlik az egyeztetés
        </h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-mint pt-6">
              <span className="flex size-10 items-center justify-center rounded-md bg-mint font-bold text-ink">
                {index + 1}
              </span>
              <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-ivory/85">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
