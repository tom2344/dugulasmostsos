'use client'

import { Phone, PhoneOff } from 'lucide-react'
import useSWR from 'swr'
import { businessConfig } from '@/lib/config/business'
import { PHONE_ROUTING_KEY, type PhoneRouting } from '@/lib/tracking/google'
import { cn } from '@/lib/utils'

type CallButtonProps = {
  placement?: string
  className?: string
}

const CALL_LABEL = 'Hívás most'

// Readable form of the fallback number: +36303722894 -> +36 30 372 2894
function formatHungarianNumber(value: string): string {
  const match = /^\+36(\d{2})(\d{3})(\d{4})$/.exec(value)
  return match ? `+36 ${match[1]} ${match[2]} ${match[3]}` : value
}
const UNAVAILABLE_LABEL = 'Hívás még nem elérhető'
const baseClassName =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-md border-2 px-6 text-base font-bold transition-colors'

export function CallButton({ className }: CallButtonProps) {
  const { data: routing } = useSWR<PhoneRouting | null>(PHONE_ROUTING_KEY, null)
  const displayNumber = routing?.displayNumber ?? formatHungarianNumber(businessConfig.fallbackPhoneE164)
  const dialNumber = routing?.dialNumber ?? (businessConfig.fallbackPhoneE164 || null)

  if (dialNumber === null) {
    return (
      <button
        type="button"
        disabled
        className={cn(baseClassName, 'cursor-not-allowed border-dashed border-ink/60 bg-ivory text-ink', className)}
      >
        <PhoneOff aria-hidden="true" className="size-5" />
        {UNAVAILABLE_LABEL}
      </button>
    )
  }

  return (
    <a
      href={`tel:${dialNumber}`}
      className={cn(baseClassName, 'border-gold bg-gold text-ink hover:border-gold-hover hover:bg-gold-hover', className)}
    >
      <Phone aria-hidden="true" className="size-5 shrink-0" />
      <span><span className="whitespace-nowrap">{CALL_LABEL}</span>{' · '}<span className="whitespace-nowrap">{displayNumber}</span></span>
    </a>
  )
}

