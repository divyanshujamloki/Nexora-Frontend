import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // This is a placeholder for actual authentication logic
    // For now, we will just allow all requests
    // In a real application, you would check for a session token here
    const isAuthenticated = false; // Replace with actual check

    const protectedRoutes = ['/dashboard', '/resume', '/interview', '/monitor', '/payroll'];
    const isProtectedRoute = protectedRoutes.some(route => request.nextUrl.pathname.startsWith(route));

    // if (isProtectedRoute && !isAuthenticated) {
    //   return NextResponse.redirect(new URL('/login', request.url));
    // }

    if (request.nextUrl.pathname === '/') {
        // redirect to dashboard if authenticated?
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*', '/resume/:path*', '/interview/:path*', '/monitor/:path*', '/payroll/:path*'],
};
