export type PriceAmount =
  | { kind: 'fixed'; huf: number }
  | { kind: 'from'; huf: number }
  | { kind: 'range'; minHuf: number; maxHuf: number }

export type ServicePrice = {
  name: string
  amount: PriceAmount
  approved: boolean
}

export type PriceNote = {
  kind: 'surcharge' | 'exception' | 'locality'
  title: string
  text: string
  localities: string[]
  approved: boolean
}

// Only approved rows are shown in the price table.
export const servicePrices: ServicePrice[] = [
  { name: 'WC duguláselhárítás', amount: { kind: 'from', huf: 5990 }, approved: true },
  { name: 'Piszoár duguláselhárítás', amount: { kind: 'from', huf: 6990 }, approved: true },
  { name: 'Kád duguláselhárítás', amount: { kind: 'from', huf: 6490 }, approved: true },
  { name: 'Zuhanyzó duguláselhárítás', amount: { kind: 'from', huf: 7490 }, approved: true },
  { name: 'Mosogató duguláselhárítás', amount: { kind: 'from', huf: 5990 }, approved: true },
  { name: 'Csap duguláselhárítás', amount: { kind: 'from', huf: 6490 }, approved: true },
  { name: 'Padlóösszefolyó duguláselhárítás', amount: { kind: 'from', huf: 7990 }, approved: true },
  { name: 'Strangcső / fővezeték duguláselhárítás', amount: { kind: 'from', huf: 8990 }, approved: true },
  { name: 'Kamerás csővizsgálat', amount: { kind: 'from', huf: 5490 }, approved: true },
  { name: 'Csőtisztítás', amount: { kind: 'from', huf: 5990 }, approved: true },
]

// Surcharges, exceptions, and locality call-outs. Only approved notes are shown.
export const priceNotes: PriceNote[] = []

export function getVisibleServicePrices(): ServicePrice[] {
  return servicePrices.filter((price) => price.approved)
}

export function getVisiblePriceNotes(): PriceNote[] {
  return priceNotes.filter((note) => note.approved)
}

function formatHuf(value: number): string {
  return `${new Intl.NumberFormat('hu-HU', { useGrouping: 'always' }).format(value)} Ft`
}

export function formatPriceAmount(amount: PriceAmount): string {
  switch (amount.kind) {
    case 'fixed':
      return formatHuf(amount.huf)
    case 'from':
      return `${formatHuf(amount.huf)}-tól`
    case 'range':
      return `${formatHuf(amount.minHuf)} – ${formatHuf(amount.maxHuf)}`
  }
}
