import { NextRequest, NextResponse } from 'next/server';

// Prototype admin and registration routes remain disabled in connected mode; /borrower uses OTP token access.
export function proxy(request: NextRequest) {
  if (process.env.NEXT_PUBLIC_RECOVERIQ_MODE !== 'prototype') {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ['/admin/:path*', '/register/:path*'] };
