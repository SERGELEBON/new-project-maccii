import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { Language } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const lang = (request.nextUrl.searchParams.get('lang') as Language) || Language.FR
    // Implementation needed for testimonials
    return NextResponse.json([])
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { language, ...data } = body
    // Implementation needed for testimonials
    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create' }, { status: 500 })
  }
}
