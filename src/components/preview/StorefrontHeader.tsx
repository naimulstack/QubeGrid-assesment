'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { PreviewMode, ThemeConfig } from '@/types/theme';
import { cn } from '@/lib/utils';

interface StorefrontHeaderProps {
  config: ThemeConfig;
  previewMode: PreviewMode;
  cartCount: number;
  onOpenCart: () => void;
}

export default function StorefrontHeader({
  config,
  previewMode,
  cartCount,
  onOpenCart,
}: StorefrontHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { general, header } = config;
  const isMobilePreview = previewMode === 'mobile';

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      {header.showAnnouncement && header.announcementText && (
        <div
          className="px-4 py-2 text-center text-xs font-semibold text-white"
          style={{ backgroundColor: 'var(--primary-color)' }}
        >
          {header.announcementText}
        </div>
      )}

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={cn(
              'rounded-lg p-2 text-slate-700 hover:bg-slate-100',
              !isMobilePreview && 'md:hidden'
            )}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

          <a href="#" className="flex items-center gap-2">
            {header.logoUrl ? (
              <div className="relative h-8 w-24">
                <Image
                  src={header.logoUrl}
                  alt={general.storeName}
                  fill
                  unoptimized
                  className="object-contain object-left"
                />
              </div>
            ) : (
              <span
                className={cn(
                  'font-extrabold tracking-tight',
                  isMobilePreview ? 'text-sm' : 'text-base sm:text-lg'
                )}
                style={{ color: 'var(--secondary-color)' }}
              >
                {general.storeName || 'STORE'}
              </span>
            )}
          </a>
        </div>

        <nav
          className={cn(
            'items-center gap-7',
            isMobilePreview ? 'hidden' : 'hidden md:flex'
          )}
        >
          {header.navItems.map((item) => (
            <a
              key={item.id}
              href={item.url || '#'}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Search store"
            className="rounded-full p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-100"
          >
            <ShoppingBag
              className="h-4 w-4"
              style={{ color: 'var(--primary-color)' }}
            />
            <span>{cartCount}</span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className={cn(
            'border-t border-slate-200 bg-white px-4 py-3',
            !isMobilePreview && 'md:hidden'
          )}
        >
          <nav className="flex flex-col space-y-1.5">
            {header.navItems.map((item) => (
              <a
                key={item.id}
                href={item.url || '#'}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}