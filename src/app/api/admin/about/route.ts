import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { Language } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const lang = (request.nextUrl.searchParams.get('lang') as Language) || Language.FR
    const [
      hero, histoire, valeurs, fondateur, equipe, galerie, realisations
    ] = await Promise.all([
      db.aboutHero.findFirst({ where: { language: lang } }),
      db.aboutHistoire.findFirst({ where: { language: lang } }),
      db.aboutValeur.findMany({ where: { language: lang }, orderBy: { order: 'asc' } }),
      db.aboutFondateur.findFirst({ where: { language: lang } }),
      db.aboutEquipeMember.findMany({ where: { language: lang }, orderBy: { order: 'asc' } }),
      db.aboutGalerieImage.findMany({ where: { language: lang }, orderBy: { order: 'asc' } }),
      db.aboutRealisation.findMany({ where: { language: lang }, orderBy: { order: 'asc' } }),
    ])
    return NextResponse.json({ hero, histoire, valeurs, fondateur, equipe, galerie, realisations })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 })
  }
}

const models = {
  hero: db.aboutHero,
  histoire: db.aboutHistoire,
  valeur: db.aboutValeur,
  fondateur: db.aboutFondateur,
  equipe: db.aboutEquipeMember,
  galerie: db.aboutGalerieImage,
  realisation: db.aboutRealisation,
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, data, language } = body
    const model = models[type as keyof typeof models]
    if (!model) return NextResponse.json({ error: 'Invalid type' }, { status: 400 })

    if ('order' in (model as any).fields) {
      const maxOrder = await (model as any).aggregate({ where: { language: language || Language.FR }, _max: { order: true } })
      data.order = (maxOrder._max.order || -1) + 1
    }
    data.language = language || Language.FR

    const result = await (model as any).create({ data })
    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create' }, { status: 500 })
  }
}
