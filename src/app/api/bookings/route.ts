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

    const bookings = await db.booking.findMany({
      where: { userId },
      include: {
        trip: true,
        reviews: true
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(bookings)

  } catch (error) {
    console.error('Get bookings error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { type, title, destination, startDate, endDate, price, description, userId, tripId } = await request.json()

    if (!type || !title || !destination || !startDate || !endDate || !price || !userId) {
      return NextResponse.json(
        { error: 'Required fields are missing' },
        { status: 400 }
      )
    }

    // Generate booking reference
    const bookingReference = `${type.toUpperCase()}-${Date.now()}`

    const booking = await db.booking.create({
      data: {
        type,
        title,
        destination,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        price: parseFloat(price),
        description,
        userId,
        tripId: tripId || null,
        bookingReference
      },
      include: {
        trip: true,
        reviews: true
      }
    })

    return NextResponse.json({
      message: 'Booking created successfully',
      booking
    })

  } catch (error) {
    console.error('Create booking error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}