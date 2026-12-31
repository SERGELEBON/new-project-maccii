'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from '@/lib/router';
import { getServices } from '@/data/maccii';
import { Icon } from '@/components/maccii/Header';
import { cn } from '@/lib/utils';
import { servicesApi } from '@/lib/admin-api';

const stats = [
  { label: 'Services gérés', value: getServices('fr').length, icon: 'briefcase', color: 'bg-primary', href: '/admin/services' },
  { label: 'Témoignages', value: 6, icon: 'quote', color: 'bg-rose', href: '/admin/testimonials' },
  { label: 'Pages de contenu', value: 5, icon: 'layout', color: 'bg-gold', href: '/admin/home' },
  { label: 'Éléments navigation', value: 11, icon: 'navigation', color: 'bg-primary-deep', href: '/admin/navigation' },
];

const quickActions = [
  { name: "Modifier la page d'accueil", href: '/admin/home', icon: 'home', desc: 'Hero, stats, sections à la une, axes' },
  { name: 'Gérer les services', href: '/admin/services', icon: 'briefcase', desc: '6 programmes d\'intervention' },
  { name: 'Ajouter un témoignage', href: '/admin/testimonials', icon: 'quote', desc: 'Témoignages bénéficiaires + vidéos' },
  { name: 'Mettre à jour le contact', href: '/admin/contact', icon: 'envelope', desc: 'Formulaire, infos, horaires' },
  { name: 'Configurer le bénévolat', href: '/admin/volunteer', icon: 'users', desc: 'Formulaire, FAQ, avantages' },
  { name: 'Éditer le footer', href: '/admin/footer', icon: 'layout', desc: 'Liens, newsletter, réseaux sociaux' },
];

export default function AdminDashboard() {
  const [dbStats, setDbStats] = useState({ services: 0, testimonials: 0, navItems: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadStats() {
      try {
        const [services, testimonials, navItems] = await Promise.all([
          servicesApi.getAll('FR'),
          fetch('/api/admin/testimonials?lang=FR').then(r => r.json()).catch(() => []),
          fetch('/api/admin/navigation?lang=FR').then(r => r.json()).catch(() => []),
        ])
        setDbStats({
          services: services.length,
          testimonials: testimonials.length,
          navItems: navItems.filter((n: any) => !n.parentId).length,
        })
      } catch (error) {
        console.error('Failed to load stats:', error)
      } finally {
        setLoading(false)
      }
    }
    loadStats()
  }, [])

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-ink">Tableau de bord</h1>
          <p className="text-muted-foreground mt-1">Gérez tout le contenu du site MAC.CII depuis cette interface</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/home" className="btn-maccii">
            <Icon name="arrowRight" className="w-4 h-4" />
            Commencer à éditer
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href} className="group bg-white rounded-2xl p-6 shadow-sm border border-line/60 hover:shadow-lg hover:border-primary/30 transition-all">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className="mt-2 text-3xl font-extrabold text-ink">
                  {stat.label === 'Services gérés' && loading ? '...' : 
                   stat.label === 'Services gérés' ? dbStats.services :
                   stat.label === 'Témoignages' ? dbStats.testimonials :
                   stat.label === 'Éléments navigation' ? dbStats.navItems : stat.value}
                </p>
              </div>
              <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0', stat.color)}>
                <Icon name={stat.icon} className="w-6 h-6" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-line/50 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Voir détails</span>
              <Icon name="arrowRight" className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>

      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-ink">Actions rapides</h2>
          <Link href="/admin/settings" className="text-sm font-medium text-primary hover:underline">Voir tous les paramètres →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((action) => (
            <Link key={action.name} href={action.href} className="group bg-white rounded-2xl p-5 shadow-sm border border-line/60 hover:shadow-lg hover:border-primary/30 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Icon name={action.icon} className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-ink group-hover:text-primary transition-colors">{action.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{action.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-5">Aperçu du contenu par langue</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {['fr', 'en'].map((lang) => (
            <div key={lang} className="bg-white rounded-2xl p-6 shadow-sm border border-line/60">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-ink capitalize">{lang === 'fr' ? 'Français' : 'Anglais'}</h3>
                <span className="px-2 py-1 text-xs font-bold rounded-full bg-primary/10 text-primary">
                  {lang === 'fr' ? 'Par défaut' : 'Secondaire'}
                </span>
              </div>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Services</dt><dd className="font-medium text-ink">{getServices(lang).length}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Témoignages</dt><dd className="font-medium text-ink">6</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Images galerie (À propos)</dt><dd className="font-medium text-ink">24</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Mots-clés SEO</dt><dd className="font-medium text-ink">Configuré</dd></div>
              </dl>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
