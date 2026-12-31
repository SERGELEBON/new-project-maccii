'use client';

import React, { useState } from 'react';
import { useRouter } from '@/lib/router';
import { UI } from '@/data/maccii';
import { Icon } from '@/components/maccii/Header';
import { cn } from '@/lib/utils';

export default function SettingsAdmin() {
  const { lang } = useRouter();
  const t = UI[lang];
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'Général', icon: 'settings' },
    { id: 'seo', label: 'SEO & Métadonnées', icon: 'search' },
    { id: 'images', label: 'Images & Médias', icon: 'image' },
    { id: 'email', label: 'Emails & Notifications', icon: 'mail' },
    { id: 'advanced', label: 'Avancé', icon: 'cog' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-ink">Paramètres</h1>
          <p className="text-muted-foreground mt-1">Configuration globale du site MAC.CII</p>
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
          {activeTab === 'general' && <GeneralSettings />}
          {activeTab === 'seo' && <SEOSettings />}
          {activeTab === 'images' && <ImagesSettings />}
          {activeTab === 'email' && <EmailSettings />}
          {activeTab === 'advanced' && <AdvancedSettings />}
        </div>
      </div>
    </div>
  );
}

function GeneralSettings() {
  return (
    <div className="space-y-6 max-w-3xl">
      <h3 className="font-semibold text-ink">Informations du site</h3>
      <div className="grid gap-4 md:grid-cols-2"><input placeholder="Nom du site" className="px-3 py-2 border border-line rounded-lg text-sm" defaultValue="MAC.CII" /><input placeholder="Description courte" className="px-3 py-2 border border-line rounded-lg text-sm" defaultValue="Organisation d'Aide et de Développement en Côte d'Ivoire" /></div>
      <textarea placeholder="Description longue" className="w-full px-3 py-2 border border-line rounded-lg text-sm" rows={3} defaultValue="Œuvrant pour un développement durable et inclusif en Côte d'Ivoire depuis 2015." />
      <div className="grid gap-4 md:grid-cols-2"><input placeholder="Téléphone principal" className="px-3 py-2 border border-line rounded-lg text-sm" defaultValue="+225 07 01 02 03 04" /><input placeholder="Email principal" className="px-3 py-2 border border-line rounded-lg text-sm" defaultValue="contact@mac.ci" /></div>
      <div className="grid gap-4 md:grid-cols-2"><input placeholder="Adresse" className="px-3 py-2 border border-line rounded-lg text-sm" defaultValue="Abidjan, Côte d'Ivoire, Plateau, Rue des Jardins" /><input placeholder="Année de fondation" className="px-3 py-2 border border-line rounded-lg text-sm" defaultValue="2015" /></div>
      <div className="flex items-center gap-4 p-4 bg-mlight/50 rounded-xl"><input type="checkbox" id="maintenance" className="w-4 h-4 accent-primary" /><label htmlFor="maintenance" className="text-sm font-medium text-ink">Mode maintenance</label></div>
    </div>
  );
}

function SEOSettings() {
  return (
    <div className="space-y-6 max-w-3xl">
      <h3 className="font-semibold text-ink">Métadonnées globales</h3>
      <div className="space-y-4"><label className="text-xs font-medium text-muted-foreground">Titre par défaut (FR)</label><input className="w-full px-3 py-2 border border-line rounded-lg text-sm" defaultValue="MAC.CI - Organisation d'Aide et de Développement en Côte d'Ivoire" /><label className="text-xs font-medium text-muted-foreground">Titre par défaut (EN)</label><input className="w-full px-3 py-2 border border-line rounded-lg text-sm" defaultValue="MAC.CI - Aid and Development Organization in Côte d'Ivoire" /></div>
      <div className="space-y-4"><label className="text-xs font-medium text-muted-foreground">Description par défaut (FR)</label><textarea className="w-full px-3 py-2 border border-line rounded-lg text-sm" rows={3} defaultValue="Œuvrant pour un développement durable et inclusif en Côte d'Ivoire depuis 2015. Éducation, santé communautaire, agriculture durable, autonomisation des femmes, logement social et insertion professionnelle." /><label className="text-xs font-medium text-muted-foreground">Description par défaut (EN)</label><textarea className="w-full px-3 py-2 border border-line rounded-lg text-sm" rows={3} defaultValue="Working for sustainable and inclusive development in Côte d'Ivoire since 2015. Education, community health, sustainable agriculture, women's empowerment, social housing and professional integration." /></div>
      <div className="space-y-4"><label className="text-xs font-medium text-muted-foreground">Image OG par défaut</label><input className="w-full px-3 py-2 border border-line rounded-lg text-sm" defaultValue="/images/maccii/photo-22.jpg" /><label className="text-xs font-medium text-muted-foreground">Favicon</label><input className="w-full px-3 py-2 border border-line rounded-lg text-sm" defaultValue="/images/logo-maccii.png" /></div>
      <div className="grid gap-4 md:grid-cols-2"><label className="text-xs font-medium text-muted-foreground">Twitter Card</label><select className="px-3 py-2 border border-line rounded-lg text-sm" defaultValue="summary_large_image"><option>summary_large_image</option><option>summary</option></select><label className="text-xs font-medium text-muted-foreground">Langue par défaut</label><select className="px-3 py-2 border border-line rounded-lg text-sm" defaultValue="fr"><option value="fr">Français</option><option value="en">English</option></select></div>
      <div className="space-y-4"><label className="text-xs font-medium text-muted-foreground">Mots-clés (séparés par des virgules)</label><textarea className="w-full px-3 py-2 border border-line rounded-lg text-sm" rows={2} defaultValue="ONG, Côte d'Ivoire, développement, éducation, santé, agriculture, femmes, logement, emploi, bénévolat, dons" /></div>
    </div>
  );
}

function ImagesSettings() {
  return (
    <div className="space-y-6 max-w-3xl">
      <h3 className="font-semibold text-ink">Gestion des images</h3>
      <div className="bg-mlight/50 rounded-xl p-4"><p className="text-sm text-muted-foreground">Les images sont stockées dans <code className="bg-white px-2 py-1 rounded">/public/images/maccii/</code></p><ul className="mt-2 text-sm text-muted-foreground space-y-1"><li>• photo-01.jpg à photo-24.jpg → Galerie À propos</li><li>• photo-18.jpg à photo-23.jpg → Hero, Services, Témoignages</li><li>• logo-maccii.png → Logo header</li><li>• presidente-*.jpg → Photos présidente</li><li>• placeholder.svg → Fallback</li></ul></div>
      <div className="space-y-4"><label className="text-xs font-medium text-muted-foreground">Optimisation automatique (Sharp)</label><div className="flex items-center gap-4"><input type="checkbox" id="sharp1" className="w-4 h-4 accent-primary" checked /><label htmlFor="sharp1" className="text-sm">WebP/AVIF</label><input type="checkbox" id="sharp2" className="w-4 h-4 accent-primary" checked /><label htmlFor="sharp2" className="text-sm">Responsive sizes</label><input type="checkbox" id="sharp3" className="w-4 h-4 accent-primary" /><label htmlFor="sharp3" className="text-sm">Blur placeholder</label></div></div>
      <div className="space-y-4"><label className="text-xs font-medium text-muted-foreground">Tailles responsive</label><div className="grid gap-2 md:grid-cols-4"><input className="px-3 py-2 border border-line rounded-lg text-sm" placeholder="640" /><input className="px-3 py-2 border border-line rounded-lg text-sm" placeholder="750" /><input className="px-3 py-2 border border-line rounded-lg text-sm" placeholder="828" /><input className="px-3 py-2 border border-line rounded-lg text-sm" placeholder="1080" /></div></div>
    </div>
  );
}

function EmailSettings() {
  return (
    <div className="space-y-6 max-w-3xl">
      <h3 className="font-semibold text-ink">Configuration email</h3>
      <div className="grid gap-4 md:grid-cols-2"><input placeholder="SMTP Host" className="px-3 py-2 border border-line rounded-lg text-sm" /><input placeholder="SMTP Port" className="px-3 py-2 border border-line rounded-lg text-sm" type="number" defaultValue={587} /></div>
      <div className="grid gap-4 md:grid-cols-2"><input placeholder="SMTP User" className="px-3 py-2 border border-line rounded-lg text-sm" /><input placeholder="SMTP Password" className="px-3 py-2 border border-line rounded-lg text-sm" type="password" /></div>
      <input placeholder="From Email" className="w-full px-3 py-2 border border-line rounded-lg text-sm" defaultValue="noreply@mac.ci" /><input placeholder="From Name" className="w-full px-3 py-2 border border-line rounded-lg text-sm" defaultValue="MAC.CII" />
      <div className="space-y-4"><label className="text-xs font-medium text-muted-foreground">Templates d'email</label><div className="flex flex-wrap gap-2"><span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">Contact form</span><span className="px-3 py-1 bg-rose/10 text-rose text-sm rounded-full">Volunteer application</span><span className="px-3 py-1 bg-gold/10 text-gold text-sm rounded-full">Newsletter signup</span><span className="px-3 py-1 bg-primary-deep/10 text-primary-deep text-sm rounded-full">Donation receipt</span></div></div>
    </div>
  );
}

function AdvancedSettings() {
  return (
    <div className="space-y-6 max-w-3xl">
      <h3 className="font-semibold text-ink">Options avancées</h3>
      <div className="space-y-4"><label className="flex items-center gap-3 p-4 bg-mlight/50 rounded-xl cursor-pointer"><input type="checkbox" className="w-4 h-4 accent-primary" defaultChecked /><div><p className="font-medium text-ink">Cache statique (ISR)</p><p className="text-sm text-muted-foreground">Regénération statique incrémentale pour les pages</p></div></label></div>
      <div className="space-y-4"><label className="flex items-center gap-3 p-4 bg-mlight/50 rounded-xl cursor-pointer"><input type="checkbox" className="w-4 h-4 accent-primary" /><div><p className="font-medium text-ink">Analytics (Google/Plausible)</p><p className="text-sm text-muted-foreground">Suivi des visites et événements</p></div></label></div>
      <div className="space-y-4"><label className="flex items-center gap-3 p-4 bg-mlight/50 rounded-xl cursor-pointer"><input type="checkbox" className="w-4 h-4 accent-primary" defaultChecked /><div><p className="font-medium text-ink">Compression Brotli/Gzip</p><p className="text-sm text-muted-foreground">Compression côté serveur pour les assets</p></div></label></div>
      <div className="space-y-4"><label className="flex items-center gap-3 p-4 bg-mlight/50 rounded-xl cursor-pointer"><input type="checkbox" className="w-4 h-4 accent-primary" defaultChecked /><div><p className="font-medium text-ink">Headers de sécurité</p><p className="text-sm text-muted-foreground">CSP, HSTS, X-Frame-Options, etc.</p></div></label></div>
      <div className="pt-4 border-t border-line"><h4 className="font-medium text-ink mb-3">Variables d'environnement</h4><div className="grid gap-2 md:grid-cols-2 text-sm"><code className="px-3 py-2 bg-mlight rounded">DATABASE_URL</code><code className="px-3 py-2 bg-mlight rounded">NEXTAUTH_SECRET</code><code className="px-3 py-2 bg-mlight rounded">NEXTAUTH_URL</code><code className="px-3 py-2 bg-mlight rounded">SMTP_*</code><code className="px-3 py-2 bg-mlight rounded">NEXT_PUBLIC_*</code></div></div>
    </div>
  );
}
