'use client';

import React from 'react';
import { useRouter } from '@/lib/router';
import { FOOTER_LINKS, SOCIALS, UI } from '@/data/maccii';
import { Icon } from '@/components/maccii/Header';
import { cn } from '@/lib/utils';

export default function FooterAdmin() {
  const { lang } = useRouter();
  const t = UI[lang];
  const footerLinks = FOOTER_LINKS[lang];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-ink">Footer</h1>
          <p className="text-muted-foreground mt-1">Gérez le pied de page du site</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="bg-white rounded-2xl shadow-sm border border-line/60 p-6">
          <h2 className="text-xl font-bold text-ink mb-6">Liens par colonne</h2>
          <div className="space-y-6">
            {Object.entries(footerLinks).map(([key, links]) => (
              <div key={key} className="border border-line/60 rounded-xl p-4">
                <h3 className="font-semibold text-ink capitalize mb-3">{key === 'useful' ? 'Liens utiles' : key === 'actions' ? 'Actions' : 'Organisation'}</h3>
                <div className="space-y-2">
                  {links.map((link, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-mlight/50 rounded-lg">
                      <span className="w-6 h-6 rounded bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{i + 1}</span>
                      <input value={link.label} readOnly className="flex-1 px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />
                      <input value={link.href} readOnly className="w-48 px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-sm border border-line/60 p-6">
          <h2 className="text-xl font-bold text-ink mb-6">Réseaux Sociaux</h2>
          <div className="space-y-3">
            {SOCIALS.map((social, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-mlight/50 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><Icon name={social.icon} className="w-5 h-5" /></div>
                <input value={social.label} readOnly className="flex-1 px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />
                <input value={social.href} readOnly className="w-64 px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-sm border border-line/60 p-6 lg:col-span-2">
          <h2 className="text-xl font-bold text-ink mb-6">Informations légales & Newsletter</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-4"><label className="text-xs font-medium text-muted-foreground">Droits d'auteur (FR)</label><input value="© 2025 MAC.CII. Tous droits réservés." readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><label className="text-xs font-medium text-muted-foreground">Droits d'auteur (EN)</label><input value="© 2025 MAC.CII. All rights reserved." readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
            <div className="space-y-4"><label className="text-xs font-medium text-muted-foreground">Crédit développeur</label><input value="Built with ♥ by Serge GUEHI" readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><label className="text-xs font-medium text-muted-foreground">Newsletter placeholder</label><input value="Rejoignez notre newsletter" readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
          </div>
        </section>
      </div>
    </div>
  );
}
