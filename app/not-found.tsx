import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col items-start gap-6 px-5 py-24 md:px-8">
      <h1 className="font-display text-4xl font-semibold tracking-tight">Ez az oldal nem található</h1>
      <p className="text-muted-ink">A keresett oldal nem létezik, vagy nincs közzétéve.</p>
      <Link href="/" className="font-medium underline underline-offset-4">
        Vissza a főoldalra
      </Link>
    </section>
  )
}
