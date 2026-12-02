export type PriceAmount =
  | { kind: 'fixed'; grossHuf: number }
  | { kind: 'from'; grossHuf: number }
  | { kind: 'range'; minGrossHuf: number; maxGrossHuf: number }

export type ServicePrice = {
  name: string
  amount: PriceAmount | null
  unit: string
  inclusions: string[]
  approved: boolean
}

export type PriceNote = {
  kind: 'surcharge' | 'exception' | 'locality'
  title: string
  text: string
  localities: string[]
  approved: boolean
}

// Candidate rows have no amount and stay unapproved until confirmed. Only approved rows with an amount are shown.
export const servicePrices: ServicePrice[] = [
  { name: 'WC-dugulás', amount: null, unit: 'munka', inclusions: [], approved: false },
  { name: 'Mosogatódugulás', amount: null, unit: 'munka', inclusions: [], approved: false },
  { name: 'Zuhany- és padlólefolyó dugulás', amount: null, unit: 'munka', inclusions: [], approved: false },
]

// Surcharges, exceptions, and locality call-outs. Only approved notes are shown.
export const priceNotes: PriceNote[] = []

export function getVisibleServicePrices(): ServicePrice[] {
  return servicePrices.filter((price) => price.approved && price.amount !== null)
}

export function getVisiblePriceNotes(): PriceNote[] {
  return priceNotes.filter((note) => note.approved)
}

function formatHuf(value: number): string {
  return `${new Intl.NumberFormat('hu-HU').format(value)} Ft`
}

export function formatPriceAmount(amount: PriceAmount): string {
  switch (amount.kind) {
    case 'fixed':
      return formatHuf(amount.grossHuf)
    case 'from':
      return `${formatHuf(amount.grossHuf)}-tól`
    case 'range':
      return `${formatHuf(amount.minGrossHuf)} – ${formatHuf(amount.maxGrossHuf)}`
  }
}
