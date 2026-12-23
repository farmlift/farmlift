import { type NextRequest } from 'next/server'
import { updateCrmSession } from '@/lib/supabase/proxy'

export async function proxy(request: NextRequest) {
  return updateCrmSession(request)
}

export const config = {
  matcher: ['/crm/:path*'],
}
