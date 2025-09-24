import { NextResponse } from 'next/server'
import { clearAuthCookie } from '@/lib/auth'

export async function POST() {
  const response = NextResponse.json(
    { message: 'Logged out successfully' },
    { status: 200 }
  )

  // Clear auth cookie
  response.headers.set('Set-Cookie', clearAuthCookie()['Set-Cookie'])

  return response
}