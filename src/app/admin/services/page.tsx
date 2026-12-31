'use client';

import React, { useState } from 'react';
import { useRouter } from '@/lib/router';
import { getServices, getService, SERVICES_FR, SERVICES_EN, UI, Service } from '@/data/maccii';
import { Icon, StrokeIcon } from '@/components/maccii/Header';
import { cn } from '@/lib/utils';

export default function ServicesAdmin() {
  const { lang } = useRouter();
  const t = UI[lang];
  const services = getServices(lang);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [activeTab, setActiveTab] = useState('list');

  const tabs = [
    { id: 'list', label: 'Liste des services', icon: 'list' },
    { id: 'create', label: 'Nouveau service', icon: 'plus' },
  ];

  if (selectedService) {
    return (
      <div className="space-y-8">
        <div className="flex items-center gap-4">
          <button onClick={() => setSelectedService(null)} className="p-2 rounded-lg hover:bg-mlight transition-colors"><Icon name="arrowLeft" className="w-5 h-5" /></button>
          <div>
            <h1 className="text-2xl font-bold text-ink">{selectedService.title}</h1>
            <p className="text-muted-foreground">Édition du service : {selectedService.slug}</p>
          </div>
        </div>
        <ServiceDetailEditor service={selectedService} onSave={() => setSelectedService(null)} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-ink">Nos Actions (Services)</h1>
          <p className="text-muted-foreground mt-1">Gérez les 6 programmes d'intervention de MAC.CII</p>
        </div>
        <button className="btn-maccii"><Icon name="plus" className="w-4 h-4" /> Nouveau service</button>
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
          {activeTab === 'list' && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div key={service.slug} className="border border-line/60 rounded-xl p-4 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedService(service)}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><StrokeIcon name={service.icon} className="w-6 h-6" /></div>
                    <div><p className="font-semibold text-ink">{service.title}</p><p className="text-sm text-muted-foreground">{service.slug}</p></div>
                  </div>
                  <p className="text-sm text-ink mb-3 line-clamp-2">{service.short}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-line/50"><span className="text-sm font-bold text-primary">{service.stat.n} {service.stat.label}</span><Icon name="arrowRight" className="w-4 h-4 text-muted-foreground" /></div>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'create' && <ServiceCreateForm onCreate={(s) => setSelectedService(s)} />}
        </div>
      </div>
    </div>
  );
}

function ServiceDetailEditor({ service, onSave }: { service: Service; onSave: () => void }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-line/60 p-6 space-y-6">
      <div className="grid gap-4 md:grid-cols-2"><div><label className="text-xs font-medium text-muted-foreground">Slug</label><input value={service.slug} readOnly className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div><div><label className="text-xs font-medium text-muted-foreground">Icône</label><input value={service.icon} readOnly className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div></div>
      <div><label className="text-xs font-medium text-muted-foreground">Titre</label><input value={service.title} readOnly className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>
      <div><label className="text-xs font-medium text-muted-foreground">Description courte</label><textarea value={service.short} readOnly className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" rows={2} /></div>
      <div><label className="text-xs font-medium text-muted-foreground">Description détaillée (paragraphes)</label><div className="mt-2 space-y-2">{service.desc.map((p, i) => <textarea key={i} value={p} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" rows={3} />)}</div></div>
      <div><label className="text-xs font-medium text-muted-foreground">Programmes</label><div className="mt-2 flex flex-wrap gap-2">{service.programs.map((p) => <span key={p} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">{p}</span>)}</div></div>
      <div className="grid gap-4 md:grid-cols-3"><div><label className="text-xs font-medium text-muted-foreground">Stat nombre</label><input value={service.stat.n} readOnly className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div><div><label className="text-xs font-medium text-muted-foreground">Stat label</label><input value={service.stat.label} readOnly className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div><div><label className="text-xs font-medium text-muted-foreground">Image principale</label><input value={service.image} readOnly className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div></div>
      <div className="grid gap-4 md:grid-cols-2"><div><label className="text-xs font-medium text-muted-foreground">Image hero</label><input value={service.hero} readOnly className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div>{service.testimonial && (<div><label className="text-xs font-medium text-muted-foreground">Témoignage</label><div className="mt-2 space-y-2"><input value={service.testimonial?.name} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={service.testimonial?.role} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><textarea value={service.testimonial?.text} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /><input value={service.testimonial?.image} readOnly className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-mlight/50" /></div></div>)}
      <div className="flex justify-end gap-3 pt-4 border-t border-line"><button onClick={onSave} className="btn-maccii"><Icon name="check" className="w-4 h-4" /> Sauver et fermer</button></div>
    </div>
  );
}

function ServiceCreateForm({ onCreate }: { onCreate: (s: Service) => void }) {
  const [form, setForm] = useState({ slug: '', title: '', icon: 'book', short: '', desc: [''], programs: [''], stat: { n: '', label: '' }, image: '', hero: '', testimonial: { name: '', role: '', text: '', image: '' } });
  return (
    <div className="space-y-6 max-w-2xl"><h3 className="font-semibold text-ink">Créer un nouveau service</h3><div className="grid gap-4 md:grid-cols-2"><div><label className="text-xs font-medium text-muted-foreground">Slug (unique)</label><input value={form.slug} onChange={(e) => setForm({...form, slug: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div><div><label className="text-xs font-medium text-muted-foreground">Icône</label><select value={form.icon} onChange={(e) => setForm({...form, icon: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm"><option value="book">book</option><option value="health">health</option><option value="leaf">leaf</option><option value="users">users</option><option value="home">home</option><option value="briefcase">briefcase</option></select></div></div><div><label className="text-xs font-medium text-muted-foreground">Titre</label><input value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div><div><label className="text-xs font-medium text-muted-foreground">Description courte</label><textarea value={form.short} onChange={(e) => setForm({...form, short: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" rows={2} /></div><div><label className="text-xs font-medium text-muted-foreground">Programmes (un par ligne)</label><textarea value={form.programs.join('\n')} onChange={(e) => setForm({...form, programs: e.target.value.split('\n')})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" rows={4} /></div><div className="grid gap-4 md:grid-cols-3"><div><label className="text-xs font-medium text-muted-foreground">Stat nombre</label><input value={form.stat.n} onChange={(e) => setForm({...form, stat: {...form.stat, n: e.target.value}})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div><div><label className="text-xs font-medium text-muted-foreground">Stat label</label><input value={form.stat.label} onChange={(e) => setForm({...form, stat: {...form.stat, label: e.target.value}})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div><div><label className="text-xs font-medium text-muted-foreground">Image</label><input value={form.image} onChange={(e) => setForm({...form, image: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div></div><div className="flex justify-end gap-3"><button onClick={() => { const newService: Service = { ...form, programs: form.programs, desc: form.desc, testimonial: form.testimonial }; onCreate(newService); }} className="btn-maccii"><Icon name="check" className="w-4 h-4" /> Créer le service</button></div></div>
  );
}
