import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { Language } from '@prisma/client'

// GET /api/admin/home - Get all home page content
export async function GET(request: NextRequest) {
  try {
    const lang = (request.nextUrl.searchParams.get('lang') as Language) || Language.FR

    const [
      hero, stats, featured, areas, statsBlocks,
      benevolat, news, stories, supporters
    ] = await Promise.all([
      prisma.homeHeroSlide.findMany({ where: { language: lang }, orderBy: { order: 'asc' } }),
      prisma.homeStat.findMany({ where: { language: lang }, orderBy: { order: 'asc' } }),
      prisma.homeFeatured.findMany({ where: { language: lang }, orderBy: { order: 'asc' } }),
      prisma.homeArea.findMany({ where: { language: lang }, orderBy: { order: 'asc' } }),
      prisma.homeStatsBlock.findMany({ where: { language: lang }, orderBy: { order: 'asc' } }),
      prisma.homeBenevolat.findFirst({ where: { language: lang } }),
      prisma.homeNews.findMany({ where: { language: lang }, orderBy: { order: 'asc' } }),
      prisma.homeStory.findMany({ where: { language: lang }, orderBy: { order: 'asc' } }),
      prisma.homeSupporter.findMany({ where: { language: lang }, orderBy: { order: 'asc' } }),
    ])

    return NextResponse.json({ hero, stats, featured, areas, statsBlocks, benevolat, news, stories, supporters })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch home content' }, { status: 500 })
  }
}

// POST /api/admin/home - Create home content item
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, data, language } = body

    let result
    switch (type) {
      case 'hero':
        const maxOrderHero = await prisma.homeHeroSlide.aggregate({ where: { language: language || Language.FR }, _max: { order: true } })
        result = await prisma.homeHeroSlide.create({ data: { ...data, order: (maxOrderHero._max.order || -1) + 1, language: language || Language.FR } })
        break
      case 'stat':
        const maxOrderStat = await prisma.homeStat.aggregate({ where: { language: language || Language.FR }, _max: { order: true } })
        result = await prisma.homeStat.create({ data: { ...data, order: (maxOrderStat._max.order || -1) + 1, language: language || Language.FR } })
        break
      case 'featured':
        const maxOrderFeat = await prisma.homeFeatured.aggregate({ where: { language: language || Language.FR }, _max: { order: true } })
        result = await prisma.homeFeatured.create({ data: { ...data, order: (maxOrderFeat._max.order || -1) + 1, language: language || Language.FR } })
        break
      case 'area':
        const maxOrderArea = await prisma.homeArea.aggregate({ where: { language: language || Language.FR }, _max: { order: true } })
        result = await prisma.homeArea.create({ data: { ...data, order: (maxOrderArea._max.order || -1) + 1, language: language || Language.FR } })
        break
      case 'statsBlock':
        const maxOrderBlock = await prisma.homeStatsBlock.aggregate({ where: { language: language || Language.FR }, _max: { order: true } })
        result = await prisma.homeStatsBlock.create({ data: { ...data, order: (maxOrderBlock._max.order || -1) + 1, language: language || Language.FR } })
        break
      case 'benevolat':
        result = await prisma.homeBenevolat.upsert({ where: { language: language || Language.FR }, update: data, create: { ...data, language: language || Language.FR } })
        break
      case 'news':
        const maxOrderNews = await prisma.homeNews.aggregate({ where: { language: language || Language.FR }, _max: { order: true } })
        result = await prisma.homeNews.create({ data: { ...data, order: (maxOrderNews._max.order || -1) + 1, language: language || Language.FR } })
        break
      case 'story':
        const maxOrderStory = await prisma.homeStory.aggregate({ where: { language: language || Language.FR }, _max: { order: true } })
        result = await prisma.homeStory.create({ data: { ...data, order: (maxOrderStory._max.order || -1) + 1, language: language || Language.FR } })
        break
      case 'supporter':
        const maxOrderSupp = await prisma.homeSupporter.aggregate({ where: { language: language || Language.FR }, _max: { order: true } })
        result = await prisma.homeSupporter.create({ data: { ...data, order: (maxOrderSupp._max.order || -1) + 1, language: language || Language.FR } })
        break
      default:
        return NextResponse.json({ error: 'Invalid type' }, { status: 400 })
    }
    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create' }, { status: 500 })
  }
}
