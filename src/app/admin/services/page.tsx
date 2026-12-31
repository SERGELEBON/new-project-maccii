'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from '@/lib/router';
import { UI } from '@/data/maccii';
import { Icon, StrokeIcon } from '@/components/maccii/Header';
import { cn } from '@/lib/utils';
import { servicesApi } from '@/lib/admin-api';

interface Service {
  id: string
  slug: string
  title: string
  icon: string
  short: string
  desc: string[]
  programs: string[]
  statN: string
  statLabel: string
  image: string
  hero: string
  testimonialName?: string
  testimonialRole?: string
  testimonialText?: string
  testimonialImage?: string
  order: number
  language: string
  createdAt: string
  updatedAt: string
}

export default function ServicesAdmin() {
  const { lang } = useRouter()
  const t = UI[lang]
  const [services, setServices] = useState<Service[]>([])
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [activeTab, setActiveTab] = useState<'list' | 'create'>('list')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    loadServices()
  }, [lang])

  const loadServices = async () => {
    setLoading(true)
    try {
      const data = await servicesApi.getAll(lang === 'fr' ? 'FR' : 'EN')
      setServices(data)
    } catch (error) {
      console.error('Failed to load services:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async (formData: any) => {
    setSaving(true)
    try {
      await servicesApi.create(formData, lang === 'fr' ? 'FR' : 'EN')
      setActiveTab('list')
      await loadServices()
    } catch (error) {
      console.error('Failed to create service:', error)
      alert('Erreur lors de la création')
    } finally {
      setSaving(false)
    }
  }

  const handleUpdate = async (id: string, data: any) => {
    setSaving(true)
    try {
      await servicesApi.update(id, data)
      setSelectedService(null)
      await loadServices()
    } catch (error) {
      console.error('Failed to update service:', error)
      alert('Erreur lors de la mise à jour')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Supprimer ce service ?')) return
    try {
      await servicesApi.delete(id)
      await loadServices()
    } catch (error) {
      console.error('Failed to delete service:', error)
      alert('Erreur lors de la suppression')
    }
  }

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
        <ServiceDetailEditor service={selectedService} onSave={() => setSelectedService(null)} onUpdate={handleUpdate} onDelete={handleDelete} saving={saving} />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-ink">Nos Actions (Services)</h1>
          <p className="text-muted-foreground mt-1">Gérez les 6 programmes d'intervention de MAC.CII</p>
        </div>
        <button onClick={() => setActiveTab('create')} className="btn-maccii"><Icon name="plus" className="w-4 h-4" /> Nouveau service</button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-line/60">
        <div className="border-b border-line overflow-x-auto">
          <nav className="flex gap-1 p-1" role="tablist">
            {['list', 'create'].map((tab) => (
              <button key={tab} role="tab" aria-selected={activeTab === tab} onClick={() => setActiveTab(tab as 'list' | 'create')} className={cn('px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap', activeTab === tab ? 'bg-primary text-white shadow-sm' : 'text-muted-foreground hover:bg-mlight hover:text-ink')}>
                {tab === 'list' ? 'Liste des services' : 'Nouveau service'}
              </button>
            ))}
          </nav>
        </div>
        <div className="p-6">
          {activeTab === 'list' && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {loading ? (
                Array(6).fill(0).map((_, i) => (
                  <div key={i} className="border border-line/60 rounded-xl p-4 animate-pulse space-y-3">
                    <div className="h-4 bg-mlight rounded w-3/4" />
                    <div className="h-4 bg-mlight rounded w-1/2" />
                    <div className="h-4 bg-mlight rounded w-full" />
                    <div className="h-4 bg-mlight rounded w-2/3" />
                  </div>
                ))
              ) : (
                services.map((service) => (
                  <div key={service.id} className="border border-line/60 rounded-xl p-4 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedService(service)}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><StrokeIcon name={service.icon} className="w-6 h-6" /></div>
                      <div><p className="font-semibold text-ink">{service.title}</p><p className="text-sm text-muted-foreground">{service.slug}</p></div>
                    </div>
                    <p className="text-sm text-ink mb-3 line-clamp-2">{service.short}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-line/50"><span className="text-sm font-bold text-primary">{service.statN} {service.statLabel}</span><Icon name="arrowRight" className="w-4 h-4 text-muted-foreground" /></div>
                  </div>
                ))
              )}
            </div>
          )}
          {activeTab === 'create' && <ServiceCreateForm onCreate={handleCreate} saving={saving} />}
        </div>
      </div>
    </div>
  );
}

function ServiceDetailEditor({ service, onSave, onUpdate, onDelete, saving }: { service: Service; onSave: () => void; onUpdate: (id: string, data: any) => void; onDelete: (id: string) => void; saving: boolean }) {
  const [editData, setEditData] = useState({
    title: service.title,
    slug: service.slug,
    icon: service.icon,
    short: service.short,
    desc: service.desc.join('\n'),
    programs: service.programs.join('\n'),
    statN: service.statN,
    statLabel: service.statLabel,
    image: service.image,
    hero: service.hero,
    testimonialName: service.testimonialName || '',
    testimonialRole: service.testimonialRole || '',
    testimonialText: service.testimonialText || '',
    testimonialImage: service.testimonialImage || '',
  })

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-line/60 p-6 space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div><label className="text-xs font-medium text-muted-foreground">Slug</label><input value={editData.slug} onChange={(e) => setEditData({...editData, slug: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div>
        <div><label className="text-xs font-medium text-muted-foreground">Icône</label><select value={editData.icon} onChange={(e) => setEditData({...editData, icon: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm"><option value="book">book</option><option value="health">health</option><option value="leaf">leaf</option><option value="users">users</option><option value="home">home</option><option value="briefcase">briefcase</option></select></div>
      </div>
      <div><label className="text-xs font-medium text-muted-foreground">Titre</label><input value={editData.title} onChange={(e) => setEditData({...editData, title: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div>
      <div><label className="text-xs font-medium text-muted-foreground">Description courte</label><textarea value={editData.short} onChange={(e) => setEditData({...editData, short: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" rows={2} /></div>
      <div><label className="text-xs font-medium text-muted-foreground">Description détaillée (un paragraphe par ligne)</label><textarea value={editData.desc} onChange={(e) => setEditData({...editData, desc: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" rows={4} /></div>
      <div><label className="text-xs font-medium text-muted-foreground">Programmes (un par ligne)</label><textarea value={editData.programs} onChange={(e) => setEditData({...editData, programs: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" rows={4} /></div>
      <div className="grid gap-4 md:grid-cols-3"><div><label className="text-xs font-medium text-muted-foreground">Stat nombre</label><input value={editData.statN} onChange={(e) => setEditData({...editData, statN: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div><div><label className="text-xs font-medium text-muted-foreground">Stat label</label><input value={editData.statLabel} onChange={(e) => setEditData({...editData, statLabel: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div><div><label className="text-xs font-medium text-muted-foreground">Image principale</label><input value={editData.image} onChange={(e) => setEditData({...editData, image: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div></div>
      <div className="grid gap-4 md:grid-cols-2"><div><label className="text-xs font-medium text-muted-foreground">Image hero</label><input value={editData.hero} onChange={(e) => setEditData({...editData, hero: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div><div><label className="text-xs font-medium text-muted-foreground">Témoignage - Nom</label><input value={editData.testimonialName} onChange={(e) => setEditData({...editData, testimonialName: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div></div>
      <div className="grid gap-4 md:grid-cols-2"><div><label className="text-xs font-medium text-muted-foreground">Témoignage - Rôle</label><input value={editData.testimonialRole} onChange={(e) => setEditData({...editData, testimonialRole: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div><div><label className="text-xs font-medium text-muted-foreground">Témoignage - Image</label><input value={editData.testimonialImage} onChange={(e) => setEditData({...editData, testimonialImage: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div></div>
      <div><label className="text-xs font-medium text-muted-foreground">Témoignage - Texte</label><textarea value={editData.testimonialText} onChange={(e) => setEditData({...editData, testimonialText: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" rows={3} /></div>
      <div className="flex justify-end gap-3 pt-4 border-t border-line">
        <button onClick={() => onDelete(service.id)} disabled={saving} className="px-4 py-2 border border-rose text-rose rounded-lg hover:bg-rose/10">Supprimer</button>
        <button onClick={() => onUpdate(service.id, { ...editData, desc: editData.desc.split('\n').filter(Boolean), programs: editData.programs.split('\n').filter(Boolean) })} disabled={saving} className="btn-maccii"><Icon name="check" className="w-4 h-4" /> {saving ? 'Sauvegarde...' : 'Sauver les modifications'}</button>
      </div>
    </div>
  );
}

function ServiceCreateForm({ onCreate, saving }: { onCreate: (data: any) => void; saving: boolean }) {
  const [form, setForm] = useState({ slug: '', title: '', icon: 'book', short: '', desc: '', programs: '', statN: '', statLabel: '', image: '', hero: '', testimonialName: '', testimonialRole: '', testimonialText: '', testimonialImage: '' })
  return (
    <div className="space-y-6 max-w-2xl"><h3 className="font-semibold text-ink">Créer un nouveau service</h3><div className="grid gap-4 md:grid-cols-2"><div><label className="text-xs font-medium text-muted-foreground">Slug (unique)</label><input value={form.slug} onChange={(e) => setForm({...form, slug: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div><div><label className="text-xs font-medium text-muted-foreground">Icône</label><select value={form.icon} onChange={(e) => setForm({...form, icon: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm"><option value="book">book</option><option value="health">health</option><option value="leaf">leaf</option><option value="users">users</option><option value="home">home</option><option value="briefcase">briefcase</option></select></div></div><div><label className="text-xs font-medium text-muted-foreground">Titre</label><input value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div><div><label className="text-xs font-medium text-muted-foreground">Description courte</label><textarea value={form.short} onChange={(e) => setForm({...form, short: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" rows={2} /></div><div><label className="text-xs font-medium text-muted-foreground">Description détaillée (un paragraphe par ligne)</label><textarea value={form.desc} onChange={(e) => setForm({...form, desc: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" rows={4} /></div><div><label className="text-xs font-medium text-muted-foreground">Programmes (un par ligne)</label><textarea value={form.programs} onChange={(e) => setForm({...form, programs: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" rows={4} /></div><div className="grid gap-4 md:grid-cols-3"><div><label className="text-xs font-medium text-muted-foreground">Stat nombre</label><input value={form.statN} onChange={(e) => setForm({...form, statN: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div><div><label className="text-xs font-medium text-muted-foreground">Stat label</label><input value={form.statLabel} onChange={(e) => setForm({...form, statLabel: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div><div><label className="text-xs font-medium text-muted-foreground">Image</label><input value={form.image} onChange={(e) => setForm({...form, image: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div></div><div className="grid gap-4 md:grid-cols-2"><div><label className="text-xs font-medium text-muted-foreground">Image hero</label><input value={form.hero} onChange={(e) => setForm({...form, hero: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div><div><label className="text-xs font-medium text-muted-foreground">Témoignage - Nom</label><input value={form.testimonialName} onChange={(e) => setForm({...form, testimonialName: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div></div><div className="grid gap-4 md:grid-cols-2"><div><label className="text-xs font-medium text-muted-foreground">Témoignage - Rôle</label><input value={form.testimonialRole} onChange={(e) => setForm({...form, testimonialRole: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div><div><label className="text-xs font-medium text-muted-foreground">Témoignage - Image</label><input value={form.testimonialImage} onChange={(e) => setForm({...form, testimonialImage: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" /></div></div><div><label className="text-xs font-medium text-muted-foreground">Témoignage - Texte</label><textarea value={form.testimonialText} onChange={(e) => setForm({...form, testimonialText: e.target.value})} className="mt-1 w-full px-3 py-2 border border-line rounded-lg text-sm" rows={3} /></div><div className="flex justify-end gap-3"><button onClick={() => onCreate({ ...form, desc: form.desc.split('\n').filter(Boolean), programs: form.programs.split('\n').filter(Boolean) })} disabled={saving} className="btn-maccii"><Icon name="check" className="w-4 h-4" /> {saving ? 'Création...' : 'Créer le service'}</button></div></div>
  );
}
