export type CompanyDetails = {
  legalName: string
  seat: string
  registryNumber: string
  taxNumber: string
  registryAuthority: string
  representative: string
  contactEmail: string
  dataProtectionContact: string
  hostingProvider: string
  hostingAddress: string
  hostingContact: string
  dataRecipients: string
  retentionPeriod: string
}

export type ServiceDetails = {
  serviceAreas: string[]
  hoursText: string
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

// Keep previewMode true until the phone number, legal details, and confirmed service data are in place.
export const businessConfig: BusinessConfig = {
  previewMode: true,
  brandName: 'Dugulás Most',
  siteUrl: 'https://dugulasmost.hu',
  fallbackPhoneE164: '+36703443664',
  company: {
    legalName: 'Dobos János e.v.',
    seat: '2315 Szigethalom, Mű út 104.',
    registryNumber: '62296890',
    taxNumber: '92046715-2-33',
    registryAuthority: 'Nemzeti Adó- és Vámhivatal',
    representative: '',
    contactEmail: '',
    dataProtectionContact: '',
    hostingProvider: '',
    hostingAddress: '',
    hostingContact: '',
    dataRecipients: '',
    retentionPeriod: '',
  },
  service: {
    serviceAreas: [],
    hoursText: '',
    priceNote: '',
  },
}

export const companyFieldLabels: Record<keyof CompanyDetails, string> = {
  legalName: 'cégnév',
  seat: 'székhely',
  registryNumber: 'cégjegyzékszám',
  taxNumber: 'adószám',
  registryAuthority: 'nyilvántartó hatóság',
  representative: 'képviselő neve',
  contactEmail: 'kapcsolattartó e-mail-cím',
  dataProtectionContact: 'adatvédelmi kapcsolattartó',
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

