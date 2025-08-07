import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const PUBLIC_SECRET = process.env.JWT_SECRET; // Should match your jwt sign secret

export async function middleware(request) {
  const { cookies, nextUrl } = request;
  const token = cookies.get('token')?.value;
  const url = nextUrl.clone();

  // Only protect /dashboard routes
  if (url.pathname.startsWith('/dashboard')) {
    if (!token) {
      url.pathname = '/login';
      url.search = '';
      return NextResponse.redirect(url);
    }

    // Optionally verify JWT token
    try {
      // jose requires a CryptoKey, get it from secret string
      const secret = new TextEncoder().encode(PUBLIC_SECRET);
      await jwtVerify(token, secret); // throws if invalid/expired
      // If verification succeeds, allow access
      return NextResponse.next();
    } catch (err) {
      // If JWT is invalid/expired, redirect to login
      url.pathname = '/login';
      url.search = '';
      return NextResponse.redirect(url);
    }
  }

  // For routes not matched, always allow
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/dashboard',
  ],
};
