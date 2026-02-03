import { NextRequest, NextResponse } from 'next/server'
import { getUsers } from '@/lib/users'

export async function GET(request: NextRequest) {
  try {
    const users = await getUsers()
    
    // Remove password from response
    const usersWithoutPassword = users.map(({ password, ...user }) => ({
      ...user,
      createdAt: new Date().toISOString(), // You can add actual createdAt from your user data
    }))

    return NextResponse.json({ users: usersWithoutPassword })
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}

