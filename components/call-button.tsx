'use client'

import { Phone, PhoneOff } from 'lucide-react'
import { usePathname } from 'next/navigation'
import useSWR from 'swr'
import { businessConfig } from '@/lib/config/business'
import {
  NO_PHONE_ROUTING,
  PHONE_ROUTING_KEY,
  trackPhoneClick,
  type PhoneRouting,
} from '@/lib/tracking/google'
import { cn } from '@/lib/utils'

type CallButtonProps = {
  placement: string
  className?: string
}

const CALL_LABEL = 'Hívás most'
const UNAVAILABLE_LABEL = 'Hívás még nem elérhető'
const baseClassName =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 text-base font-semibold transition-colors'

export function CallButton({ placement, className }: CallButtonProps) {
  const pathname = usePathname()
  const { data: routing } = useSWR<PhoneRouting>(PHONE_ROUTING_KEY, null, {
    fallbackData: NO_PHONE_ROUTING,
  })
  const dialNumber = routing?.dialNumber ?? (businessConfig.fallbackPhoneE164 || null)

  if (businessConfig.previewMode || dialNumber === null) {
    return (
      <button
        type="button"
        disabled
        className={cn(baseClassName, 'cursor-not-allowed bg-line text-muted-ink', className)}
      >
        <PhoneOff aria-hidden="true" className="size-5" />
        {UNAVAILABLE_LABEL}
      </button>
    )
  }

  return (
    <a
      href={`tel:${dialNumber}`}
      onClick={() => trackPhoneClick({ placement, pagePath: pathname })}
      className={cn(baseClassName, 'bg-lime text-ink hover:bg-lime-hover', className)}
    >
      <Phone aria-hidden="true" className="size-5" />
      {CALL_LABEL}
    </a>
  )
}
