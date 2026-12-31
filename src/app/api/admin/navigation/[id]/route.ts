import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const item = await db.navItem.findUnique({
      where: { id },
      include: { children: { orderBy: { order: 'asc' } } },
    })
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(item)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { label, href, order, language, children } = body

    const item = await db.navItem.update({
      where: { id },
      data: { label, href, order, language },
    })

    if (children) {
      await db.navItem.deleteMany({ where: { parentId: id } })
      await db.navItem.createMany({
        data: children.map((c: any, i: number) => ({ ...c, order: i, parentId: id, language: item.language })),
      })
    }

    const updated = await db.navItem.findUnique({
      where: { id },
      include: { children: { orderBy: { order: 'asc' } } },
    })
    return NextResponse.json(updated)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await db.navItem.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 })
  }
}
