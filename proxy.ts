import { NextResponse } from 'next/server'
import { businessConfig } from './lib/config/business'

export function proxy() {
  const response = NextResponse.next()
  if (businessConfig.previewMode) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  }
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
