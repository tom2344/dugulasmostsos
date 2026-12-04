import { getApprovedCities } from './cities'

export type CompanyDetails = {
  legalName: string
  seat: string
  registryNumber: string
  taxNumber: string
  registryAuthority: string
  contactEmail: string
  hostingProvider: string
  hostingAddress: string
  hostingContact: string
  dataRecipients: string
  retentionPeriod: string
}

export type ServiceDetails = {
  serviceAreas: string[]
  hoursText: string
  opens: string
  closes: string
  priceNote: string
}

export type BusinessConfig = {
  previewMode: boolean
  brandName: string
  siteUrl: string
  fallbackPhoneE164: string
  company: CompanyDetails
  service: ServiceDetails
}

const hosting = process.env.CF_PAGES === '1'
  ? {
      hostingProvider: 'Cloudflare, Inc.',
      hostingAddress: '101 Townsend Street, San Francisco, CA 94107, Egyesült Államok',
      hostingContact: 'legal@cloudflare.com',
    }
  : process.env.NETLIFY === 'true'
  ? {
      hostingProvider: 'Netlify, Inc.',
      hostingAddress: '101 2nd Street, San Francisco, CA 94105, Egyesült Államok',
      hostingContact: 'support@netlify.com',
    }
  : {
      hostingProvider: 'Vercel Inc.',
      hostingAddress: '440 N Barranca Avenue #4133, Covina, CA 91723, Egyesült Államok',
      hostingContact: 'privacy@vercel.com',
    }

// Keep previewMode true until the phone number, legal details, and confirmed service data are in place.
const opens = '08:00'
const closes = '20:00'

export const businessConfig: BusinessConfig = {
  previewMode: false,
  brandName: 'Dugulás Most',
  siteUrl: process.env.NEXT_PUBLIC_SITE_ORIGIN ?? 'https://dugulasmostsos.hu',
  fallbackPhoneE164: '+36303722894',
  company: {
    legalName: 'Dobos János e.v.',
    seat: '2315 Szigethalom, Mű út 104.',
    registryNumber: '62296890',
    taxNumber: '92046715-2-33',
    registryAuthority: 'Nemzeti Adó- és Vámhivatal',
    contactEmail: 'dugulasmostsos@gmail.com',
    ...hosting,
    dataRecipients: 'Tárhely és forgalomvédelem: Cloudflare. E-mailes kapcsolattartás: Google Gmail. Jogszabályi esetben: az illetékes hatóság.',
    retentionPeriod: 'Megkeresés és visszahívás lezárása, illetve számlázási, panaszkezelési és jogi cél esetén az irányadó határidő.',
  },
  service: {
    serviceAreas: getApprovedCities().map((city) => city.name),
    hoursText: `Telefonon mindennap ${opens} és ${closes} között érhet el minket.`,
    opens,
    closes,
    priceNote: '',
  },
}

export const companyFieldLabels: Record<keyof CompanyDetails, string> = {
  legalName: 'cégnév',
  seat: 'székhely',
  registryNumber: 'egyéni vállalkozói nyilvántartási szám',
  taxNumber: 'adószám',
  registryAuthority: 'nyilvántartó hatóság',
  contactEmail: 'kapcsolattartó e-mail-cím',
  hostingProvider: 'tárhely-szolgáltató neve',
  hostingAddress: 'tárhely-szolgáltató címe',
  hostingContact: 'tárhely-szolgáltató elérhetősége',
  dataRecipients: 'adatok címzettjei',
  retentionPeriod: 'adatok megőrzési ideje',
}

export function missingCompanyFieldLabels(
  company: CompanyDetails,
  fields: (keyof CompanyDetails)[] = Object.keys(companyFieldLabels) as (keyof CompanyDetails)[],
): string[] {
  return fields.filter((key) => company[key].trim() === '').map((key) => companyFieldLabels[key])
}

export function getSiteOrigin(): string {
  return businessConfig.siteUrl.replace(/\/$/, '')
}


