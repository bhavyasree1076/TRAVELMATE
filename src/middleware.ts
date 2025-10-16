import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Routes that require authentication
const protectedRoutes = ['/trip-planner', '/my-bookings', '/maps', '/travelmate-ai', '/dashboard']

// Routes that should redirect to dashboard if user is already authenticated
const authRoutes = ['/login', '/signup']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if the route is protected
  if (protectedRoutes.some(route => pathname.startsWith(route))) {
    const user = request.cookies.get('user')?.value
    
    if (!user) {
      // Redirect to login if not authenticated
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  // Check if the route is for authentication
  if (authRoutes.includes(pathname)) {
    const user = request.cookies.get('user')?.value
    
    if (user) {
      // Redirect to dashboard if already authenticated
      return NextResponse.redirect(new URL('/trip-planner', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}