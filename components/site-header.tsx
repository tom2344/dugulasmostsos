import Link from 'next/link'
import { businessConfig } from '@/lib/config/business'

const navigationItems = [
  { href: '/#problemak', label: 'Tünetek' },
  { href: '/#menet', label: 'Szolgáltatás' },
  { href: '/#gyik', label: 'GYIK' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas">
      <div className="mx-auto flex h-16 w-full max-w-[1160px] items-center justify-between gap-6 px-5 md:px-8">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight">
          {businessConfig.brandName}
        </Link>
        <nav aria-label="Fő navigáció" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
