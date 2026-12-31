import { PrismaClient, Language, Role } from '@prisma/client'
import * as data from '../src/data/maccii'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Clear existing data (in order due to foreign keys)
  await prisma.homeSupporter.deleteMany()
  await prisma.homeStory.deleteMany()
  await prisma.homeNews.deleteMany()
  await prisma.homeBenevolat.deleteMany()
  await prisma.homeStatsBlock.deleteMany()
  await prisma.homeArea.deleteMany()
  await prisma.homeFeatured.deleteMany()
  await prisma.homeStat.deleteMany()
  await prisma.homeHeroSlide.deleteMany()

  await prisma.aboutRealisation.deleteMany()
  await prisma.aboutGalerieImage.deleteMany()
  await prisma.aboutEquipeMember.deleteMany()
  await prisma.aboutFondateur.deleteMany()
  await prisma.aboutValeur.deleteMany()
  await prisma.aboutHistoire.deleteMany()
  await prisma.aboutHero.deleteMany()

  await prisma.service.deleteMany()

  await prisma.testimonial.deleteMany()
  await prisma.testimonialVideo.deleteMany()
  await prisma.testimonialStats.deleteMany()
  await prisma.testimonialCTA.deleteMany()

  await prisma.contactInfo.deleteMany()
  await prisma.contactCTA.deleteMany()
  await prisma.contactHero.deleteMany()

  await prisma.volunteerFAQ.deleteMany()
  await prisma.volunteerFormConfig.deleteMany()
  await prisma.volunteerAvantage.deleteMany()
  await prisma.volunteerHero.deleteMany()

  await prisma.footerLegal.deleteMany()
  await prisma.footerSocial.deleteMany()
  await prisma.footerLink.deleteMany()

  await prisma.navItem.deleteMany()

  await prisma.siteSettings.deleteMany()

  console.log('🗑️  Cleared existing data')

  // ==================== NAVIGATION ====================
  const navItemsFR = data.NAV_FR
  const navItemsEN = data.NAV_EN

  for (const [lang, items] of [[Language.FR, navItemsFR], [Language.EN, navItemsEN]] as const) {
    for (let i = 0; i < items.length; i++) {
      const item = items[i]
      const parent = await prisma.navItem.create({
        data: {
          label: item.label,
          href: item.href,
          order: i,
          language: lang,
        },
      })

      if (item.children) {
        for (let j = 0; j < item.children.length; j++) {
          const child = item.children[j]
          await prisma.navItem.create({
            data: {
              label: child.label,
              href: child.href,
              order: j,
              language: lang,
              parentId: parent.id,
            },
          })
        }
      }
    }
  }
  console.log('✅ Navigation seeded')

  // ==================== HOME ====================
  for (const lang of [Language.FR, Language.EN]) {
    const d = lang === Language.FR ? data.HOME_FR : data.HOME_EN

    // Hero slides
    for (let i = 0; i < d.hero.length; i++) {
      const s = d.hero[i]
      await prisma.homeHeroSlide.create({
        data: { image: s.image, title: s.title, subtitle: s.subtitle, buttons: s.buttons, order: i, language: lang },
      })
    }

    // Stats bar
    for (let i = 0; i < d.stats.length; i++) {
      const s = d.stats[i]
      await prisma.homeStat.create({ data: { n: s.n, suffix: s.suffix, label: s.label, order: i, language: lang } })
    }

    // Featured
    for (let i = 0; i < d.featured.length; i++) {
      const f = d.featured[i]
      await prisma.homeFeatured.create({ data: { badge: f.badge, title: f.title, text: f.text, image: f.image, href: f.href, order: i, language: lang } })
    }

    // Areas
    for (let i = 0; i < d.areas.length; i++) {
      const a = d.areas[i]
      await prisma.homeArea.create({ data: { title: a.title, text: a.text, image: a.image, color: a.color, href: a.href, order: i, language: lang } })
    }

    // Stats blocks
    for (let i = 0; i < d.statsBlocks.length; i++) {
      const b = d.statsBlocks[i]
      await prisma.homeStatsBlock.create({ data: { title: b.title, n: b.n, label: b.label, color: b.color, order: i, language: lang } })
    }

    // Benevolat
    await prisma.homeBenevolat.create({ data: { image: d.benevolat.image, title: d.benevolat.title, text: d.benevolat.text, href: d.benevolat.href, language: lang } })

    // News
    for (let i = 0; i < d.news.length; i++) {
      const n = d.news[i]
      await prisma.homeNews.create({ data: { title: n.title, image: n.image, href: n.href, order: i, language: lang } })
    }

    // Stories
    for (let i = 0; i < d.stories.items.length; i++) {
      const s = d.stories.items[i]
      await prisma.homeStory.create({ data: { title: s.title, text: s.text, image: s.image, href: s.href, order: i, language: lang } })
    }

    // Supporters
    for (let i = 0; i < d.supporters.length; i++) {
      const s = d.supporters[i]
      await prisma.homeSupporter.create({ data: { name: s.name, role: s.role, text: s.text, image: s.image, order: i, language: lang } })
    }
  }
  console.log('✅ Home seeded')

  // ==================== ABOUT ====================
  for (const lang of [Language.FR, Language.EN]) {
    const d = lang === Language.FR ? data.ABOUT_FR : data.ABOUT_EN

    await prisma.aboutHero.create({ data: { title: d.hero.title, subtitle: d.hero.subtitle, image: d.histoire.image, language: lang } })

    await prisma.aboutHistoire.create({ data: { kicker: d.histoire.kicker, title: d.histoire.title, subtitle: d.histoire.subtitle, paras: d.histoire.paras, image: d.histoire.image, language: lang } })

    for (let i = 0; i < d.valeurs.items.length; i++) {
      const v = d.valeurs.items[i]
      await prisma.aboutValeur.create({ data: { icon: v.icon, title: v.title, text: v.text, order: i, language: lang } })
    }

    await prisma.aboutFondateur.create({ data: { title: d.fondateur.title, paras: d.fondateur.paras, signature: d.fondateur.signature, role: d.fondateur.role, image: d.fondateur.image, language: lang } })

    for (let i = 0; i < d.equipe.members.length; i++) {
      const m = d.equipe.members[i]
      await prisma.aboutEquipeMember.create({ data: { name: m.name, role: m.role, bio: m.bio, image: m.image, order: i, language: lang } })
    }

    for (let i = 0; i < 24; i++) {
      const num = String(i + 1).padStart(2, '0')
      await prisma.aboutGalerieImage.create({ data: { filename: `photo-${num}.jpg`, caption: lang === Language.FR ? `Photo ${i + 1} — activités et rencontres de MAC.CII` : `Photo ${i + 1} — MAC.CII activities and meetings`, order: i, language: lang } })
    }

    for (let i = 0; i < d.realisations.stats.length; i++) {
      const s = d.realisations.stats[i]
      await prisma.aboutRealisation.create({ data: { n: s.n, label: s.label, order: i, language: lang } })
    }
  }
  console.log('✅ About seeded')

  // ==================== SERVICES ====================
  for (const lang of [Language.FR, Language.EN]) {
    const services = lang === Language.FR ? data.SERVICES_FR : data.SERVICES_EN
    for (let i = 0; i < services.length; i++) {
      const s = services[i]
      await prisma.service.create({
        data: {
          slug: s.slug,
          title: s.title,
          icon: s.icon,
          short: s.short,
          desc: s.desc,
          programs: s.programs,
          statN: s.stat.n,
          statLabel: s.stat.label,
          image: s.image,
          hero: s.hero,
          testimonialName: s.testimonial?.name,
          testimonialRole: s.testimonial?.role,
          testimonialText: s.testimonial?.text,
          testimonialImage: s.testimonial?.image,
          order: i,
          language: lang,
        },
      })
    }
  }
  console.log('✅ Services seeded')

  // ==================== TESTIMONIALS ====================
  for (const lang of [Language.FR, Language.EN]) {
    const d = lang === Language.FR ? data.TESTIMONIALS_FR : data.TESTIMONIALS_EN

    await prisma.testimonialCTA.create({ data: { title: d.cta.title, text: d.cta.text, language: lang } })

    for (let i = 0; i < d.stats.length; i++) {
      const s = d.stats[i]
      await prisma.testimonialStats.create({ data: { n: s.n, label: s.label, order: i, language: lang } })
    }

    for (let i = 0; i < d.items.length; i++) {
      const t = d.items[i]
      await prisma.testimonial.create({ data: { text: t.text, tag: t.tag, name: t.name, role: t.role, city: t.city, image: t.image, order: i, language: lang } })
    }

    for (let i = 0; i < d.videos.items.length; i++) {
      const v = d.videos.items[i]
      await prisma.testimonialVideo.create({ data: { title: v.title, text: v.text, image: v.image, order: i, language: lang } })
    }
  }
  console.log('✅ Testimonials seeded')

  // ==================== CONTACT ====================
  for (const lang of [Language.FR, Language.EN]) {
    const d = lang === Language.FR ? data.CONTACT_FR : data.CONTACT_EN

    await prisma.contactHero.create({ data: { title: d.hero.title, subtitle: d.hero.subtitle, language: lang } })

    for (let i = 0; i < d.infos.length; i++) {
      const info = d.infos[i]
      await prisma.contactInfo.create({ data: { icon: info.icon, title: info.title, lines: info.lines, order: i, language: lang } })
    }

    await prisma.contactCTA.create({ data: { title: d.cta.title, text: d.cta.text, language: lang } })
  }
  console.log('✅ Contact seeded')

  // ==================== VOLUNTEER ====================
  for (const lang of [Language.FR, Language.EN]) {
    const d = lang === Language.FR ? data.VOLUNTEER_FR : data.VOLUNTEER_EN

    await prisma.volunteerHero.create({ data: { title: d.hero.title, subtitle: d.hero.subtitle, language: lang } })

    for (let i = 0; i < d.avantages.items.length; i++) {
      const a = d.avantages.items[i]
      await prisma.volunteerAvantage.create({ data: { icon: a.icon, title: a.title, text: a.text, order: i, language: lang } })
    }

    await prisma.volunteerFormConfig.create({ data: { niveaux: d.niveaux, disponibilites: d.disponibilites, domaines: d.domaines, consentement: d.consentement, language: lang } })

    for (let i = 0; i < d.faq.items.length; i++) {
      const f = d.faq.items[i]
      await prisma.volunteerFAQ.create({ data: { q: f.q, a: f.a, order: i, language: lang } })
    }
  }
  console.log('✅ Volunteer seeded')

  // ==================== FOOTER ====================
  const footerLinksFR = (data as any).FOOTER_LINKS?.fr || { useful: [], actions: [], organisation: [] }
  const footerLinksEN = (data as any).FOOTER_LINKS?.en || { useful: [], actions: [], organisation: [] }

  for (const [lang, links] of [[Language.FR, footerLinksFR], [Language.EN, footerLinksEN]] as const) {
    for (const [section, items] of Object.entries(links)) {
      for (let i = 0; i < items.length; i++) {
        await prisma.footerLink.create({ data: { section, label: items[i].label, href: items[i].href, order: i, language: lang } })
      }
    }
  }

  for (let i = 0; i < data.SOCIALS.length; i++) {
    const s = data.SOCIALS[i]
    await prisma.footerSocial.create({ data: { label: s.label, icon: s.icon, href: s.href, order: i } })
  }

  await prisma.footerLegal.create({
    data: {
      rightsFR: data.UI.fr.rights,
      rightsEN: data.UI.en.rights,
      credit: data.UI.fr.credit,
      newsletterFR: data.UI.fr.joinNewsletter,
      newsletterEN: data.UI.en.joinNewsletter,
    },
  })
  console.log('✅ Footer seeded')

  // ==================== SETTINGS ====================
  await prisma.siteSettings.create({
    data: {
      siteName: 'MAC.CII',
      description: 'Organisation d\'Aide et de Développement en Côte d\'Ivoire',
      phone: '+225 07 01 02 03 04',
      email: 'contact@mac.ci',
      address: 'Abidjan, Côte d\'Ivoire, Plateau, Rue des Jardins',
      foundedYear: 2015,
      maintenance: false,
      defaultTitleFR: data.UI.fr.tagline,
      defaultTitleEN: data.UI.en.tagline,
      defaultDescFR: 'Œuvrant pour un développement durable et inclusif en Côte d\'Ivoire depuis 2015. Éducation, santé communautaire, agriculture durable, autonomisation des femmes, logement social et insertion professionnelle.',
      defaultDescEN: 'Working for sustainable and inclusive development in Côte d\'Ivoire since 2015. Education, community health, sustainable agriculture, women\'s empowerment, social housing and professional integration.',
      ogImage: '/images/maccii/photo-22.jpg',
      favicon: '/images/logo-maccii.png',
      twitterCard: 'summary_large_image',
      defaultLang: Language.FR,
      keywords: 'ONG, Côte d\'Ivoire, développement, éducation, santé, agriculture, femmes, logement, emploi, bénévolat, dons',
    },
  })
  console.log('✅ Settings seeded')

  // ==================== ADMIN USER ====================
  await prisma.user.upsert({
    where: { email: 'admin@mac.ci' },
    update: {},
    create: {
      email: 'admin@mac.ci',
      name: 'Admin MAC.CII',
      password: '$2b$10$dummyhash', // Will be replaced with real hash
      role: Role.ADMIN,
    },
  })
  console.log('✅ Admin user created')

  console.log('🎉 Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
