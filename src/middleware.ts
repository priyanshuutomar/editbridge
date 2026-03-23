import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Protect admin dashboard routes
  if (pathname.startsWith('/dashboard/admin')) {
    const adminSession = request.cookies.get('admin_session')
    
    // If not authenticated, redirect to login page
    if (!adminSession || adminSession.value !== 'authenticated') {
      const loginUrl = new URL('/admin/login', request.url)
      return NextResponse.redirect(loginUrl)
    }
  }
  
  // Redirect authenticated admins away from login page
  if (pathname === '/admin/login') {
    const adminSession = request.cookies.get('admin_session')
    if (adminSession && adminSession.value === 'authenticated') {
      return NextResponse.redirect(new URL('/dashboard/admin', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/dashboard/admin/:path*',
    '/admin/login',
  ],
}
