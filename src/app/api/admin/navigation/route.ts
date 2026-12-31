import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { Language } from '@prisma/client'

export async function GET() {
  try {
    const items = await db.navItem.findMany({
      where: { parentId: null },
      include: { children: { orderBy: { order: 'asc' } } },
      orderBy: { order: 'asc' },
    })
    return NextResponse.json(items)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch navigation' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { label, href, order, language, parentId, children } = body

    const item = await db.navItem.create({
      data: {
        label,
        href,
        order: order || 0,
        language: language || Language.FR,
        parentId: parentId || null,
        children: children ? {
          create: children.map((c: any, i: number) => ({ ...c, order: i }))
        } : undefined,
      },
      include: { children: true },
    })
    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create navigation item' }, { status: 500 })
  }
}
