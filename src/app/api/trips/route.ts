import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    const trips = await db.trip.findMany({
      where: { userId },
      include: {
        days: {
          include: {
            activities: true
          }
        },
        bookings: true
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(trips)

  } catch (error) {
    console.error('Get trips error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, destination, startDate, endDate, description, budget, travelers, userId } = await request.json()

    if (!title || !destination || !startDate || !endDate || !userId) {
      return NextResponse.json(
        { error: 'Required fields are missing' },
        { status: 400 }
      )
    }

    const trip = await db.trip.create({
      data: {
        title,
        destination,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        description,
        budget: budget ? parseFloat(budget) : null,
        travelers: travelers || 1,
        userId
      },
      include: {
        days: {
          include: {
            activities: true
          }
        },
        bookings: true
      }
    })

    return NextResponse.json({
      message: 'Trip created successfully',
      trip
    })

  } catch (error) {
    console.error('Create trip error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}