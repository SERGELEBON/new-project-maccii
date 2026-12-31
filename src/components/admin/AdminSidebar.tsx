'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Icon } from '@/components/maccii/Header';

const navigation = [
  { name: 'Tableau de bord', href: '/admin', icon: 'home' },
  { name: 'Navigation & Menus', href: '/admin/navigation', icon: 'navigation' },
  { name: 'Page d\'accueil', href: '/admin/home', icon: 'home' },
  { name: 'À propos', href: '/admin/about', icon: 'info' },
  { name: 'Nos Actions (Services)', href: '/admin/services', icon: 'briefcase' },
  { name: 'Témoignages', href: '/admin/testimonials', icon: 'quote' },
  { name: 'Contact', href: '/admin/contact', icon: 'envelope' },
  { name: 'Bénévolat', href: '/admin/volunteer', icon: 'users' },
  { name: 'Footer', href: '/admin/footer', icon: 'layout' },
  { name: 'Paramètres', href: '/admin/settings', icon: 'settings' },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen bg-white border-r border-line transition-all duration-300',
        collapsed ? 'w-20' : 'w-72'
      )}
      aria-label="Navigation administrateur"
    >
      <div className="flex h-full flex-col">
        {/* Logo & Toggle */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-line">
          <Link href="/admin" className="flex items-center gap-2" aria-label="MAC.CII Admin">
            {!collapsed && (
              <span className="font-bold text-xl text-primary">MAC.CII</span>
            )}
            <span className="text-xs text-primary font-bold">Admin</span>
          </Link>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg text-muted-foreground hover:bg-muted transition-colors"
            aria-label={collapsed ? 'Déplier le menu' : 'Replier le menu'}
            aria-expanded={!collapsed}
          >
            <Icon
              name={collapsed ? 'chevronRight' : 'chevronLeft'}
              className="w-5 h-5"
            />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" role="navigation" aria-label="Menu principal">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                  isActive
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-ink hover:bg-mlight hover:text-primary',
                  collapsed && 'justify-center'
                )}
                aria-current={isActive ? 'page' : undefined}
                title={collapsed ? item.name : undefined}
              >
                <Icon name={item.icon} className="w-5 h-5 shrink-0" aria-hidden="true" />
                {!collapsed && <span className="truncate">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-line">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-ink hover:bg-mlight hover:text-primary transition-all',
              collapsed && 'justify-center'
            )}
            title={collapsed ? 'Voir le site' : undefined}
          >
            <Icon name="arrowRight" className="w-5 h-5 shrink-0 rotate-90" aria-hidden="true" />
            {!collapsed && <span className="truncate">Voir le site</span>}
          </Link>
        </div>
      </div>
    </aside>
  );
}