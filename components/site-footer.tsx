import { ConsentManager } from '@/components/consent-manager'
import Link from 'next/link'
import { CallButton } from '@/components/call-button'
import { businessConfig } from '@/lib/config/business'

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-6 px-5 py-10 pb-28 md:flex-row md:items-center md:justify-between md:px-8 md:pb-10">
        <div className="flex flex-col gap-4">
          <p className="font-display text-lg font-semibold">{businessConfig.brandName}</p>
          <p className="text-sm text-muted-ink">{businessConfig.service.hoursText}</p>
          <CallButton placement="footer" className="w-fit" />
        </div>
        <nav aria-label="Lábléc navigáció">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            <li>
              <Link href="/impresszum" className="underline-offset-4 hover:underline">
                Impresszum
              </Link>
            </li>
            <li>
              <Link href="/adatkezeles" className="underline-offset-4 hover:underline">
                Adatkezelés
              </Link>
            </li>
          <li><ConsentManager /></li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
