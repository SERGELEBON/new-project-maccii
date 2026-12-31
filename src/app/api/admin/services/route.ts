import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { Language } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const lang = (request.nextUrl.searchParams.get('lang') as Language) || Language.FR
    const services = await prisma.service.findMany({ where: { language: lang }, orderBy: { order: 'asc' } })
    return NextResponse.json(services)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch services' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { language, ...data } = body
    const maxOrder = await prisma.service.aggregate({ where: { language: language || Language.FR }, _max: { order: true } })
    const service = await prisma.service.create({ data: { ...data, order: (maxOrder._max.order || -1) + 1, language: language || Language.FR } })
    return NextResponse.json(service, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create service' }, { status: 500 })
  }
}
