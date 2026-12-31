'use client';

import React, { useState } from 'react';
import { useRouter } from '@/lib/router';
import { TESTIMONIALS_FR, TESTIMONIALS_EN, UI } from '@/data/maccii';
import { Icon } from '@/components/maccii/Header';
import { cn } from '@/lib/utils';

export default function TestimonialsAdmin() {
  const { lang } = useRouter();
  const t = UI[lang];
  const d = lang === 'fr' ? TESTIMONIALS_FR : TESTIMONIALS_EN;
  const [activeTab, setActiveTab] = useState('items');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ text: '', tag: '', name: '', role: '', city: '', image: '' });

  const tabs = [
    { id: 'hero', label: 'Hero', icon: 'layout' },
    { id: 'stats', label: 'Stats', icon: 'chart' },
    { id: 'items', label: 'Témoignages', icon: 'quote' },
    { id: 'videos', label: 'Vidéos', icon: 'play' },
    { id: 'cta', label: 'CTA', icon: 'target' },
  ];

  const handleEdit = (index: number, item: typeof d.items[0]) => {
    setEditingIndex(index);
    setEditForm({ text: item.text, tag: item.tag, name: item.name, role: item.role, city: item.city, image: item.image });
  };

  const handleSave = () => {
    console.log('Save testimonial:', editForm);
    setEditingIndex(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-ink">Témoignages</h1>
          <p className="text-muted-foreground mt-1">Gérez les témoignages des bénéficiaires et partenaires</p>
        </div>
        <button className="btn-maccii"><Icon name="plus" className="w-4 h-4" /> Ajouter un témoignage</button>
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
          {activeTab === 'stats' && <StatsEditor stats={d.stats} />}
          {activeTab === 'items' && <ItemsEditor items={d.items} editingIndex={editingIndex} editForm={editForm} setEditForm={setEditForm} onEdit={handleEdit} onSave={handleSave} onCancel={() => setEditingIndex(null)} />}
          {activeTab === 'videos' && <VideosEditor videos={d.videos} />}
          {activeTab === 'cta' && <CTAEditor cta={d.cta} />}
        </div>
      </div>
    </div>
  );
}

function HeroEditor({ hero }: { hero: typeof TESTIMONIALS_FR.hero }) {
  return (
    <div className="space-y-4"><h3 className="font-semibold text-ink">Hero Section</h3><input value={hero.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><textarea value={hero.subtitle} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
  );
}

function StatsEditor({ stats }: { stats: typeof TESTIMONIALS_FR.stats }) {
  return (
    <div className="space-y-4"><h3 className="font-semibold text-ink">Stats ({stats.length})</h3><div className="grid gap-4 md:grid-cols-3">{stats.map((s, i) => <div key={i} className="border border-line/60 rounded-xl p-4"><input value={s.n} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={s.label} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>)}</div></div>
  );
}

function ItemsEditor({ items, editingIndex, editForm, setEditForm, onEdit, onSave, onCancel }: any) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-ink">Témoignages ({items.length})</h3>
      <div className="space-y-4">
        {items.map((item: any, index: number) => (
          <div key={index} className="border border-line/60 rounded-xl p-4">
            {editingIndex === index ? (
              <div className="space-y-3">
                <div className="grid gap-4 md:grid-cols-2"><input value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})} className="w-full px-3 py-2 border border-line rounded-lg text-sm" placeholder="Nom" /><input value={editForm.role} onChange={(e) => setEditForm({...editForm, role: e.target.value})} className="w-full px-3 py-2 border border-line rounded-lg text-sm" placeholder="Rôle" /></div>
                <div className="grid gap-4 md:grid-cols-2"><input value={editForm.tag} onChange={(e) => setEditForm({...editForm, tag: e.target.value})} className="w-full px-3 py-2 border border-line rounded-lg text-sm" placeholder="Tag" /><input value={editForm.city} onChange={(e) => setEditForm({...editForm, city: e.target.value})} className="w-full px-3 py-2 border border-line rounded-lg text-sm" placeholder="Ville" /></div>
                <input value={editForm.image} onChange={(e) => setEditForm({...editForm, image: e.target.value})} className="w-full px-3 py-2 border border-line rounded-lg text-sm" placeholder="Image" />
                <textarea value={editForm.text} onChange={(e) => setEditForm({...editForm, text: e.target.value})} className="w-full px-3 py-2 border border-line rounded-lg text-sm" rows={4} placeholder="Texte du témoignage" />
                <div className="flex justify-end gap-2"><button onClick={onSave} className="btn-maccii"><Icon name="check" className="w-4 h-4" /> Sauver</button><button onClick={onCancel} className="px-4 py-2 border border-line rounded-lg">Annuler</button></div>
              </div>
            ) : (
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-lg bg-mlight/50 flex items-center justify-center overflow-hidden"><img src={item.image} alt={item.name} className="w-full h-full object-cover" /></div>
                <div className="flex-1 min-w-0"><p className="font-semibold text-ink">{item.name}</p><p className="text-sm text-primary">{item.tag}</p><p className="text-sm text-muted-foreground">{item.role} • {item.city}</p><p className="mt-2 text-sm text-ink line-clamp-3">{item.text}</p></div>
                <button onClick={() => onEdit(index, item)} className="p-2 rounded-lg hover:bg-mlight transition-colors"><Icon name="arrowRight" className="w-5 h-5" /></button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function VideosEditor({ videos }: { videos: typeof TESTIMONIALS_FR.videos }) {
  return (
    <div className="space-y-4"><h3 className="font-semibold text-ink">Vidéos ({videos.items.length})</h3><div className="space-y-4">{videos.items.map((v, i) => <div key={i} className="border border-line/60 rounded-xl p-4"><input value={v.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={v.text} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={v.image} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>)}</div></div>
  );
}

function CTAEditor({ cta }: { cta: typeof TESTIMONIALS_FR.cta }) {
  return (
    <div className="space-y-4"><h3 className="font-semibold text-ink">Call to Action</h3><input value={cta.title} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><textarea value={cta.text} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
  );
}
