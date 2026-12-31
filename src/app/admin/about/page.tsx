'use client';

import React, { useState } from 'react';
import { useRouter } from '@/lib/router';
import { ABOUT_FR, ABOUT_EN, UI } from '@/data/maccii';
import { Icon } from '@/components/maccii/Header';
import { cn } from '@/lib/utils';

export default function AboutAdmin() {
  const { lang } = useRouter();
  const t = UI[lang];
  const d = lang === 'fr' ? ABOUT_FR : ABOUT_EN;
  const [activeTab, setActiveTab] = useState('hero');

  const tabs = [
    { id: 'hero', label: 'Hero', icon: 'layout' },
    { id: 'histoire', label: 'Notre Histoire', icon: 'book' },
    { id: 'valeurs', label: 'Valeurs', icon: 'award' },
    { id: 'equipe', label: 'Équipe/Fondateur', icon: 'users' },
    { id: 'galerie', label: 'Galerie (24 photos)', icon: 'image' },
    { id: 'realisations', label: 'Réalisations', icon: 'target' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-ink">Page À propos</h1>
          <p className="text-muted-foreground mt-1">Gérez le contenu de la page À propos</p>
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
          {activeTab === 'histoire' && <HistoireEditor histoire={d.histoire} />}
          {activeTab === 'valeurs' && <ValeursEditor valeurs={d.valeurs} />}
          {activeTab === 'equipe' && <EquipeEditor equipe={d.equipe} fondateur={d.fondateur} />}
          {activeTab === 'galerie' && <GalerieEditor />}
          {activeTab === 'realisations' && <RealisationsEditor realisations={d.realisations} />}
        </div>
      </div>
    </div>
  );
}

function HeroEditor({ hero }: { hero: typeof ABOUT_FR.hero }) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-ink">Hero Section</h3>
      <div className="space-y-4">
        <input value={hero.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" placeholder="Titre" />
        <textarea value={hero.subtitle} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" placeholder="Sous-titre" />
        <input value={hero.image || ''} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" placeholder="Image" />
      </div>
    </div>
  );
}

function HistoireEditor({ histoire }: { histoire: typeof ABOUT_FR.histoire }) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-ink">Notre Histoire</h3>
      <div className="space-y-4">
        <input value={histoire.kicker} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />
        <input value={histoire.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />
        <input value={histoire.subtitle} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />
        <div><label className="text-xs font-medium text-muted-foreground">Paragraphes</label><div className="mt-2 space-y-2">{histoire.paras.map((p, i) => <textarea key={i} value={p} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" rows={3} />)}</div></div>
        <input value={histoire.image} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />
      </div>
    </div>
  );
}

function ValeursEditor({ valeurs }: { valeurs: typeof ABOUT_FR.valeurs }) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-ink">Valeurs ({valeurs.items.length})</h3>
      <div className="space-y-4">
        <input value={valeurs.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />
        <input value={valeurs.subtitle} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />
        <div className="grid gap-4 md:grid-cols-2">
          {valeurs.items.map((v, i) => (
            <div key={i} className="border border-line/60 rounded-xl p-4"><input value={v.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={v.icon} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><textarea value={v.text} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EquipeEditor({ equipe, fondateur }: { equipe: typeof ABOUT_FR.equipe; fondateur: typeof ABOUT_FR.fondateur }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-ink">Équipe ({equipe.members.length})</h3>
        <div className="mt-4 space-y-4">
          {equipe.members.map((m, i) => (
            <div key={i} className="border border-line/60 rounded-xl p-4"><input value={m.name} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={m.role} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><textarea value={m.bio} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={m.image} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-semibold text-ink">Fondateur</h3>
        <div className="mt-4 space-y-4">
          <input value={fondateur.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />
          <div><label className="text-xs font-medium text-muted-foreground">Paragraphes</label><div className="mt-2 space-y-2">{fondateur.paras.map((p, i) => <textarea key={i} value={p} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" rows={3} />)}</div></div>
          <input value={fondateur.signature} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={fondateur.role} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={fondateur.image} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />
        </div>
      </div>
    </div>
  );
}

function GalerieEditor() {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-ink">Galerie Photos (24 images)</h3>
      <p className="text-sm text-muted-foreground">Les images sont nommées photo-01.jpg à photo-24.jpg dans /public/images/maccii/</p>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 24 }, (_, i) => {
          const num = String(i + 1).padStart(2, '0');
          return (
            <div key={num} className="border border-line/60 rounded-xl p-3 text-center">
              <div className="aspect-[4/3] bg-mlight/50 rounded-lg mb-2 flex items-center justify-center"><span className="text-muted-foreground text-sm">photo-{num}.jpg</span></div>
              <p className="text-xs font-medium text-ink">Photo {i + 1}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RealisationsEditor({ realisations }: { realisations: typeof ABOUT_FR.realisations }) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-ink">Réalisations</h3>
      <div className="space-y-4">
        <input value={realisations.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />
        <input value={realisations.subtitle} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />
        <div className="grid gap-4 md:grid-cols-2">
          {realisations.stats.map((s, i) => (
            <div key={i} className="border border-line/60 rounded-xl p-4"><input value={s.n} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={s.label} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
          ))}
        </div>
      </div>
    </div>
  );
}
