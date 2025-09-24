import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { users } from '@/lib/db/schema'
import { hashPassword, generateToken, setAuthCookie } from '@/lib/auth'
import { eq } from 'drizzle-orm'
import { generateId } from '@/lib/utils'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, password } = body

    // Validate input
    if (!name || !email || !password) {
      return NextResponse.json(
        { message: 'Name, email, and password are required' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1)

    if (existingUser.length > 0) {
      return NextResponse.json(
        { message: 'User with this email already exists' },
        { status: 409 }
      )
    }

    // Hash password
    const passwordHash = await hashPassword(password)

    // Create user
    const userId = generateId()
    const newUser = await db
      .insert(users)
      .values({
        id: userId,
        name,
        email,
        passwordHash,
      })
      .returning()

    // Generate JWT token
    const token = generateToken({
      userId: newUser[0].id,
      email: newUser[0].email,
    })

    // Create response with auth cookie
    const response = NextResponse.json(
      {
        message: 'User created successfully',
        user: {
          id: newUser[0].id,
          name: newUser[0].name,
          email: newUser[0].email,
        },
      },
      { status: 201 }
    )

    // Set auth cookie
    response.headers.set('Set-Cookie', setAuthCookie(token)['Set-Cookie'])

    return response
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
