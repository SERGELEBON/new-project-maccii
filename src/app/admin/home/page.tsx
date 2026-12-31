'use client';

import React, { useState } from 'react';
import { useRouter } from '@/lib/router';
import { HOME_FR, HOME_EN, UI } from '@/data/maccii';
import { Icon } from '@/components/maccii/Header';
import { cn } from '@/lib/utils';

export default function HomeAdmin() {
  const { lang } = useRouter();
  const t = UI[lang];
  const d = lang === 'fr' ? HOME_FR : HOME_EN;
  const [activeTab, setActiveTab] = useState('hero');

  const tabs = [
    { id: 'hero', label: 'Hero Carousel', icon: 'layout' },
    { id: 'stats', label: 'Stats Bar', icon: 'chart' },
    { id: 'featured', label: 'À la une', icon: 'star' },
    { id: 'areas', label: 'Axes d\'intervention', icon: 'target' },
    { id: 'statsBlocks', label: 'Blocs stats', icon: 'chart' },
    { id: 'benevolat', label: 'Bénévolat', icon: 'heart' },
    { id: 'news', label: 'Actualités', icon: 'newspaper' },
    { id: 'stories', label: 'Histoires', icon: 'book' },
    { id: 'supporters', label: 'Supporters', icon: 'users' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-ink">Page d'accueil</h1>
          <p className="text-muted-foreground mt-1">Gérez toutes les sections de la page d'accueil</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-line/60">
        <div className="border-b border-line overflow-x-auto">
          <nav className="flex gap-1 p-1" role="tablist">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap',
                  activeTab === tab.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-muted-foreground hover:bg-mlight hover:text-ink'
                )}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'hero' && (
            <HeroEditor hero={d.hero} />
          )}
          {activeTab === 'stats' && (
            <StatsEditor stats={d.stats} />
          )}
          {activeTab === 'featured' && (
            <FeaturedEditor featured={d.featured} />
          )}
          {activeTab === 'areas' && (
            <AreasEditor areas={d.areas} />
          )}
          {activeTab === 'statsBlocks' && (
            <StatsBlocksEditor blocks={d.statsBlocks} />
          )}
          {activeTab === 'benevolat' && (
            <BenevolatEditor benevolat={d.benevolat} />
          )}
          {activeTab === 'news' && (
            <NewsEditor news={d.news} />
          )}
          {activeTab === 'stories' && (
            <StoriesEditor stories={d.stories} />
          )}
          {activeTab === 'supporters' && (
            <SupportersEditor supporters={d.supporters} />
          )}
        </div>
      </div>
    </div>
  );
}

function HeroEditor({ hero }: { hero: typeof HOME_FR.hero }) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-ink">Slides du Hero ({hero.length})</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {hero.map((slide, i) => (
          <div key={i} className="border border-line/60 rounded-xl p-4">
            <div className="flex items-start justify-between mb-3">
              <span className="font-medium text-ink">Slide {i + 1}</span>
              <button className="p-2 rounded-lg hover:bg-rose/10 text-rose"><Icon name="trash" className="w-4 h-4" /></button>
            </div>
            <div className="space-y-3">
              <div><label className="text-xs font-medium text-muted-foreground">Image</label><input value={slide.image} readOnly className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
              <div><label className="text-xs font-medium text-muted-foreground">Titre</label><input value={slide.title} readOnly className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
              <div><label className="text-xs font-medium text-muted-foreground">Sous-titre</label><input value={slide.subtitle} readOnly className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
              <div><label className="text-xs font-medium text-muted-foreground">Boutons</label><div className="mt-1 flex gap-2">{slide.buttons.map((b) => <span key={b.label} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">{b.label} → {b.href}</span>)}</div></div>
            </div>
          </div>
        ))}
      </div>
      <button className="mt-4 btn-maccii"><Icon name="plus" className="w-4 h-4" /> Ajouter un slide</button>
    </div>
  );
}

function StatsEditor({ stats }: { stats: typeof HOME_FR.stats }) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-ink">Stats Bar ({stats.length} items)</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {stats.map((stat, i) => (
          <div key={i} className="border border-line/60 rounded-xl p-4 flex items-center gap-4">
            <span className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">{i + 1}</span>
            <div className="flex-1 space-y-2">
              <div className="flex gap-2"><input value={stat.n} readOnly className="px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50 w-24" /><input value={stat.suffix} readOnly className="px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50 w-16" /></div>
              <input value={stat.label} readOnly className="px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeaturedEditor({ featured }: { featured: typeof HOME_FR.featured }) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-ink">Sections À la une ({featured.length} items)</h3>
      <div className="space-y-4">
        {featured.map((f, i) => (
          <div key={i} className="border border-line/60 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3"><span className="font-medium text-ink">{f.badge}</span><span className="text-sm text-muted-foreground">{f.title}</span></div>
            <div className="space-y-2"><input value={f.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={f.text} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={f.image} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={f.href} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AreasEditor({ areas }: { areas: typeof HOME_FR.areas }) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-ink">Axes d'intervention ({areas.length})</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {areas.map((area, i) => (
          <div key={i} className="border border-line/60 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3"><span className="font-medium text-ink">{area.title}</span><span className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary">{area.color}</span></div>
            <div className="space-y-2"><input value={area.text} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={area.image} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={area.href} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatsBlocksEditor({ blocks }: { blocks: typeof HOME_FR.statsBlocks }) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-ink">Blocs stats plein ({blocks.length})</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {blocks.map((b, i) => (
          <div key={i} className="border border-line/60 rounded-xl p-4"><span className="font-medium text-ink">{b.title}</span><div className="mt-2 space-y-1"><input value={b.n} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={b.label} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={b.color} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div></div>
        ))}
      </div>
    </div>
  );
}

function BenevolatEditor({ benevolat }: { benevolat: typeof HOME_FR.benevolat }) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-ink">Section Bénévolat</h3>
      <div className="border border-line/60 rounded-xl p-4 space-y-3">
        <input value={benevolat.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" placeholder="Titre" />
        <textarea value={benevolat.text} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" placeholder="Texte" />
        <input value={benevolat.image} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" placeholder="Image" />
        <input value={benevolat.href} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" placeholder="Lien" />
      </div>
    </div>
  );
}

function NewsEditor({ news }: { news: typeof HOME_FR.news }) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-ink">Actualités ({news.length})</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {news.map((n, i) => (
          <div key={i} className="border border-line/60 rounded-xl p-4"><input value={n.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={n.image} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={n.href} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
        ))}
      </div>
    </div>
  );
}

function StoriesEditor({ stories }: { stories: typeof HOME_FR.stories }) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-ink">Histoires ({stories.items.length})</h3>
      <div className="space-y-4">
        {stories.items.map((s, i) => (
          <div key={i} className="border border-line/60 rounded-xl p-4"><input value={s.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><textarea value={s.text} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={s.image} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={s.href} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
        ))}
      </div>
    </div>
  );
}

function SupportersEditor({ supporters }: { supporters: typeof HOME_FR.supporters }) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-ink">Supporters ({supporters.length})</h3>
      <div className="space-y-4">
        {supporters.map((s, i) => (
          <div key={i} className="border border-line/60 rounded-xl p-4"><input value={s.name} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={s.role} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><textarea value={s.text} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={s.image} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
        ))}
      </div>
    </div>
  );
}
