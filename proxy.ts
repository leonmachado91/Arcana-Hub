import { type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

/**
 * Proxy for session handling and route protection.
 * Public routes: /login, /signup, /
 * Protected routes: /menu, /profile, /campaign/*
 */
export async function proxy(request: NextRequest) {
  // Update Supabase session before continuing.
  const response = await updateSession(request)

  const publicPaths = ['/login', '/signup', '/']
  const isPublicPath =
    publicPaths.includes(request.nextUrl.pathname) ||
    request.nextUrl.pathname.startsWith('/(auth)')

  // TODO: implement real auth checks using session info.
  // Keep allowing all routes for now.

  return response
}

export const config = {
  matcher: [
    // Match all paths except static assets and favicon.
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
