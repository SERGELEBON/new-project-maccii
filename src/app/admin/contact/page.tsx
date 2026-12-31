'use client';

import React, { useState } from 'react';
import { useRouter } from '@/lib/router';
import { CONTACT_FR, CONTACT_EN, UI } from '@/data/maccii';
import { Icon } from '@/components/maccii/Header';
import { cn } from '@/lib/utils';

export default function ContactAdmin() {
  const { lang } = useRouter();
  const t = UI[lang];
  const d = lang === 'fr' ? CONTACT_FR : CONTACT_EN;
  const [activeTab, setActiveTab] = useState('hero');

  const tabs = [
    { id: 'hero', label: 'Hero', icon: 'layout' },
    { id: 'form', label: 'Formulaire', icon: 'mail' },
    { id: 'infos', label: 'Infos Contact', icon: 'mapPin' },
    { id: 'cta', label: 'CTA', icon: 'target' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-ink">Contact</h1>
          <p className="text-muted-foreground mt-1">Gérez la page de contact et les informations</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-line/60">
        <div className="border-b border-line overflow-x-auto">
          <nav className="flex gap-1 p-1" role="tablist">
            {tabs.map((tab) => (
              <button key={tab.id} role="tab" aria-selected={activeTab === tab.id} onClick={() => setActiveTab(tab.id)} className={cn('px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap', activeTab === tab.id ? 'bg-primary text-white shadow-sm' : 'text-muted-foreground hover:bg-mlight hover:text-ink')}>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="p-6">
          {activeTab === 'hero' && <HeroEditor hero={d.hero} />}
          {activeTab === 'form' && <FormEditor formTitle={d.formTitle} />}
          {activeTab === 'infos' && <InfosEditor infos={d.infos} />}
          {activeTab === 'cta' && <CTAEditor cta={d.cta} />}
        </div>
      </div>
    </div>
  );
}

function HeroEditor({ hero }: { hero: typeof CONTACT_FR.hero }) {
  return (
    <div className="space-y-4"><h3 className="font-semibold text-ink">Hero Section</h3><input value={hero.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><textarea value={hero.subtitle} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
  );
}

function FormEditor({ formTitle }: { formTitle: string }) {
  return (
    <div className="space-y-4"><h3 className="font-semibold text-ink">Formulaire de contact</h3><input value={formTitle} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><p className="text-sm text-muted-foreground">Champs : Nom complet, Email, Sujet, Message (tous requis)</p></div>
  );
}

function InfosEditor({ infos }: { infos: typeof CONTACT_FR.infos }) {
  return (
    <div className="space-y-4"><h3 className="font-semibold text-ink">Informations de contact ({infos.length})</h3><div className="space-y-4">{infos.map((info, i) => <div key={i} className="border border-line/60 rounded-xl p-4 flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><Icon name={info.icon} className="w-6 h-6" /></div><div className="flex-1"><input value={info.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><div className="mt-2 space-y-1">{info.lines.map((l, j) => <input key={j} value={l} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />)}</div></div></div>)}</div></div>
  );
}

function CTAEditor({ cta }: { cta: typeof CONTACT_FR.cta }) {
  return (
    <div className="space-y-4"><h3 className="font-semibold text-ink">Call to Action</h3><input value={cta.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><textarea value={cta.text} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
  );
}
