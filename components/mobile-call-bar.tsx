import { CallButton } from '@/components/call-button'

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <CallButton placement="mobile-bar" className="w-full" />
    </div>
  )
}
