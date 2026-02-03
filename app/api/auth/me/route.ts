import { NextRequest, NextResponse } from 'next/server'
import { getUsers } from '@/lib/users'

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const token = authHeader.substring(7)
    
    try {
      // Decode base64 token
      const decoded = JSON.parse(Buffer.from(token, 'base64').toString())
      const users = await getUsers()
      const user = users.find((u) => u.id === decoded.id && u.email === decoded.email)

      if (!user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        )
      }

      return NextResponse.json({
        user: { id: user.id, name: user.name, email: user.email },
      })
    } catch (error) {
      console.error('Token decode error:', error)
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }
  } catch (error) {
    console.error('Auth error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

