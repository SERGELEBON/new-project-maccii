'use client';

import React, { useState } from 'react';
import { useRouter } from '@/lib/router';
import { NAV_FR, NAV_EN, UI, FOOTER_LINKS, SOCIALS } from '@/data/maccii';
import { Icon, StrokeIcon } from '@/components/maccii/Header';
import { cn } from '@/lib/utils';

const SERVICE_ICONS = ['book', 'health', 'leaf', 'users', 'home', 'briefcase'];

export default function NavigationAdmin() {
  const { lang } = useRouter();
  const t = UI[lang];
  const nav = lang === 'fr' ? NAV_FR : NAV_EN;
  const footerLinks = FOOTER_LINKS[lang];
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState({ label: '', href: '', desc: '' });

  const handleEdit = (item: { label: string; href: string; desc?: string }) => {
    setEditingId(item.href);
    setEditData({ label: item.label, href: item.href, desc: item.desc || '' });
  };

  const handleSave = () => {
    console.log('Save:', editData);
    setEditingId(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-ink">Navigation & Menus</h1>
          <p className="text-muted-foreground mt-1">Gérez la navigation principale, les menus déroulants et le footer</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-maccii">
            <Icon name="arrowRight" className="w-4 h-4" />
            Ajouter un élément
          </button>
        </div>
      </div>

      {/* Main Navigation */}
      <section className="bg-white rounded-2xl shadow-sm border border-line/60 p-6">
        <h2 className="text-xl font-bold text-ink mb-6">Navigation Principale (Header)</h2>
        <div className="space-y-4">
          {nav.map((item, index) => (
            <div key={item.href} className="border border-line/60 rounded-xl p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">{index + 1}</span>
                  <div className="flex-1">
                    {editingId === item.href ? (
                      <div className="flex gap-2 flex-wrap">
                        <input value={editData.label} onChange={(e) => setEditData({...editData, label: e.target.value})} className="px-3 py-2 border border-line rounded-lg text-sm" placeholder="Label" />
                        <input value={editData.href} onChange={(e) => setEditData({...editData, href: e.target.value})} className="px-3 py-2 border border-line rounded-lg text-sm" placeholder="Href" />
                        {item.children && (
                          <input value={editData.desc} onChange={(e) => setEditData({...editData, desc: e.target.value})} className="px-3 py-2 border border-line rounded-lg text-sm" placeholder="Description" />
                        )}
                        <button onClick={handleSave} className="px-3 py-2 bg-primary text-white rounded-lg text-sm">Sauver</button>
                        <button onClick={() => setEditingId(null)} className="px-3 py-2 border border-line rounded-lg text-sm">Annuler</button>
                      </div>
                    ) : (
                      <>
                        <p className="font-semibold text-ink">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.href}</p>
                      </>
                    )}
                  </div>
                  {item.children && (
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-rose/10 text-rose">
                      {item.children.length} sous-menus
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {item.children && (
                    <button className="p-2 rounded-lg hover:bg-mlight transition-colors" title="Gérer les sous-menus">
                      <StrokeIcon name="list" className="w-5 h-5" />
                    </button>
                  )}
                  {!editingId ? (
                    <button onClick={() => handleEdit(item)} className="p-2 rounded-lg hover:bg-mlight transition-colors" title="Modifier">
                      <Icon name="arrowRight" className="w-5 h-5" />
                    </button>
                  ) : null}
                </div>
              </div>
              {item.children && !editingId && (
                <div className="mt-4 ml-12 border-l-2 border-line/50 pl-4 space-y-2">
                  {item.children.map((child, ci) => (
                    <div key={child.href} className="flex items-center gap-3 text-sm bg-mlight/50 rounded-lg p-3">
                      <span className="w-6 h-6 rounded bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{ci + 1}</span>
                      <span className="font-medium text-ink">{child.label}</span>
                      <span className="text-muted-foreground">{child.href}</span>
                      {child.desc && <span className="text-muted-foreground italic">- {child.desc}</span>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer Links */}
      <section className="bg-white rounded-2xl shadow-sm border border-line/60 p-6">
        <h2 className="text-xl font-bold text-ink mb-6">Liens du Footer</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries(footerLinks).map(([key, links]) => (
            <div key={key} className="space-y-4">
              <h3 className="font-semibold text-ink capitalize">{key === 'useful' ? 'Liens utiles' : key === 'actions' ? 'Actions' : 'Organisation'}</h3>
              <div className="space-y-2">
                {links.map((link, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-mlight/50 rounded-lg">
                    <span className="w-6 h-6 rounded bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{i + 1}</span>
                    <span className="font-medium text-ink">{link.label}</span>
                    <span className="text-muted-foreground text-sm">{link.href}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Social Networks */}
      <section className="bg-white rounded-2xl shadow-sm border border-line/60 p-6">
        <h2 className="text-xl font-bold text-ink mb-6">Réseaux Sociaux</h2>
        <div className="space-y-3">
          {SOCIALS.map((social, i) => (
            <div key={i} className="flex items-center gap-4 p-4 bg-mlight/50 rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Icon name={social.icon} className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-ink">{social.label}</p>
                <p className="text-sm text-muted-foreground">{social.href}</p>
              </div>
              <button className="p-2 rounded-lg hover:bg-line transition-colors"><Icon name="arrowRight" className="w-5 h-5" /></button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
