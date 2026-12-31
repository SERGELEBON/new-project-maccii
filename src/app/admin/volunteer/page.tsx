'use client';

import React, { useState } from 'react';
import { useRouter } from '@/lib/router';
import { VOLUNTEER_FR, VOLUNTEER_EN, UI } from '@/data/maccii';
import { Icon } from '@/components/maccii/Header';
import { cn } from '@/lib/utils';

export default function VolunteerAdmin() {
  const { lang } = useRouter();
  const t = UI[lang];
  const d = lang === 'fr' ? VOLUNTEER_FR : VOLUNTEER_EN;
  const [activeTab, setActiveTab] = useState('hero');

  const tabs = [
    { id: 'hero', label: 'Hero', icon: 'layout' },
    { id: 'avantages', label: 'Avantages', icon: 'award' },
    { id: 'form', label: 'Formulaire', icon: 'mail' },
    { id: 'faq', label: 'FAQ', icon: 'help' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-ink">Bénévolat</h1>
          <p className="text-muted-foreground mt-1">Gérez la page Devenir Bénévole</p>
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
          {activeTab === 'avantages' && <AvantagesEditor avantages={d.avantages} />}
          {activeTab === 'form' && <FormEditor d={d} />}
          {activeTab === 'faq' && <FAQEditor faq={d.faq} />}
        </div>
      </div>
    </div>
  );
}

function HeroEditor({ hero }: { hero: typeof VOLUNTEER_FR.hero }) {
  return (
    <div className="space-y-4"><h3 className="font-semibold text-ink">Hero Section</h3><input value={hero.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><textarea value={hero.subtitle} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
  );
}

function AvantagesEditor({ avantages }: { avantages: typeof VOLUNTEER_FR.avantages }) {
  return (
    <div className="space-y-4"><h3 className="font-semibold text-ink">Avantages ({avantages.items.length})</h3><div className="space-y-4">{avantages.items.map((a, i) => <div key={i} className="border border-line/60 rounded-xl p-4"><input value={a.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={a.icon} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><textarea value={a.text} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>)}</div></div>
  );
}

function FormEditor({ d }: { d: typeof VOLUNTEER_FR }) {
  return (
    <div className="space-y-6">
      <div><h3 className="font-semibold text-ink">Champs du formulaire</h3><p className="text-sm text-muted-foreground mt-1">Prénom, Nom, Email, Téléphone, Date de naissance, Adresse, Niveau d'études, Disponibilité, Expérience, Compétences, Domaines d'intérêt (multi), Motivation, Contact urgence (nom + tel), Consentement</p></div>
      <div><h3 className="font-semibold text-ink">Niveaux d'études ({d.niveaux.length})</h3><div className="mt-2 flex flex-wrap gap-2">{d.niveaux.map((n) => <span key={n} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">{n}</span>)}</div></div>
      <div><h3 className="font-semibold text-ink">Disponibilités ({d.disponibilites.length})</h3><div className="mt-2 flex flex-wrap gap-2">{d.disponibilites.map((n) => <span key={n} className="px-3 py-1 bg-rose/10 text-rose text-sm rounded-full">{n}</span>)}</div></div>
      <div><h3 className="font-semibold text-ink">Domaines d'intérêt ({d.domaines.length})</h3><div className="mt-2 flex flex-wrap gap-2">{d.domaines.map((n) => <span key={n} className="px-3 py-1 bg-gold/10 text-gold text-sm rounded-full">{n}</span>)}</div></div>
      <div><h3 className="font-semibold text-ink">Consentement</h3><textarea value={d.consentement} readOnly className="mt-2 w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" rows={3} /></div>
    </div>
  );
}

function FAQEditor({ faq }: { faq: typeof VOLUNTEER_FR.faq }) {
  return (
    <div className="space-y-4"><h3 className="font-semibold text-ink">FAQ ({faq.items.length})</h3><div className="space-y-4">{faq.items.map((item, i) => <div key={i} className="border border-line/60 rounded-xl p-4"><input value={item.q} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><textarea value={item.a} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" rows={3} /></div>)}</div></div>
  );
}
