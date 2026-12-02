import { businessConfig } from '@/lib/config/business'

export function PreviewNotice() {
  if (!businessConfig.previewMode) return null

  return (
    <p role="status" className="bg-ink text-canvas">
      <span className="mx-auto block w-full max-w-[1160px] px-5 py-2.5 text-sm font-medium md:px-8">
        Bemutató oldal · a telefonos elérhetőség még nincs beállítva
      </span>
    </p>
  )
}
