import type { Metadata, Viewport } from 'next'
import { ConsentManager } from '@/components/consent-manager'
import { MobileCallBar } from '@/components/mobile-call-bar'
import { PreviewNotice } from '@/components/preview-notice'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { businessConfig } from '@/lib/config/business'
import { assertLaunchReady } from '@/lib/config/launch'
import './globals.css'

const siteDescription =
  'Mondja el, hol áll a víz, és melyik településen van a probléma. Ezek alapján lehet egyeztetni a kiszállásról és a várható költségről.'

export const metadata: Metadata = {
  metadataBase: businessConfig.siteUrl ? new URL(businessConfig.siteUrl) : undefined,
  title: {
    default: `${businessConfig.brandName} · Lefolyó-dugulás`,
    template: `%s · ${businessConfig.brandName}`,
  },
  description: siteDescription,
  robots: businessConfig.previewMode
    ? { index: false, follow: false }
    : { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#f5f0e6',
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  assertLaunchReady()

  return (
    <html lang="hu" className="light">
      <body className="flex min-h-screen flex-col bg-canvas font-sans text-ink antialiased">
        <a
          href="#tartalom"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
        >
          Ugrás a tartalomhoz
        </a>
        <PreviewNotice />
        <SiteHeader />
        <main id="tartalom" className="flex flex-1 flex-col pb-[calc(7rem+env(safe-area-inset-bottom))] md:pb-0">
          {children}
        </main>
        <SiteFooter />
        <MobileCallBar />
        <ConsentManager />
      </body>
    </html>
  )
}
