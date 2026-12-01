import { NextResponse } from 'next/server';

/**
 * Demo accounts have been disabled.
 * All users must register and authenticate via standard verified credentials.
 */
export async function GET() {
  return NextResponse.json(
    { error: 'Demo accounts are disabled. Please sign up or log in with verified credentials.' },
    { status: 403 }
  );
}

export async function POST() {
  return NextResponse.json(
    { error: 'Demo accounts are disabled. Please sign up or log in with verified credentials.' },
    { status: 403 }
  );
}

