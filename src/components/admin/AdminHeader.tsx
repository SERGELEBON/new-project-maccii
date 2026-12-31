'use client';

import React from 'react';
import { Icon } from '@/components/maccii/Header';

export function AdminHeader() {
  return (
    <header className="sticky top-0 z-30 w-full h-16 bg-white border-b border-line">
      <div className="mx-auto max-w-full px-4 lg:px-8 h-full flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-ink">Administration MAC.CII</h1>
          <span className="hidden sm:inline-block w-px h-6 bg-line" aria-hidden="true" />
          <span className="text-sm text-muted-foreground">Gestion complète du contenu</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Language indicator */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-mlight">
            <span className="text-xs font-bold text-primary">FR</span>
            <span className="text-xs text-muted-foreground">/</span>
            <span className="text-xs font-medium text-ink">EN</span>
          </div>

          {/* Quick actions */}
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-muted-foreground hover:bg-mlight hover:text-primary transition-colors"
            aria-label="Voir le site public"
            title="Voir le site public"
          >
            <Icon name="arrowRight" className="w-5 h-5 rotate-90" />
          </a>

          {/* User menu placeholder */}
          <div className="flex items-center gap-2 pl-3 border-l border-line">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
              SG
            </div>
            <span className="hidden md:block text-sm font-medium text-ink">Serge</span>
          </div>
        </div>
      </div>
    </header>
  );
}