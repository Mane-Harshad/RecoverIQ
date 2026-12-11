import {NextRequest,NextResponse} from 'next/server';
// The prototype borrower/admin/registration routes are not real account services yet.
export function proxy(request:NextRequest){if(process.env.NEXT_PUBLIC_RECOVERIQ_MODE!=='prototype')return NextResponse.redirect(new URL('/login',request.url));return NextResponse.next();}
export const config={matcher:['/borrower/:path*','/admin/:path*','/register/:path*']};
