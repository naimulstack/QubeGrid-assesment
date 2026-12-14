'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { ThemeConfig } from '../types/theme';

interface HeroBannerProps {
  hero: ThemeConfig['hero'];
}

export default function HeroBanner({ hero }: HeroBannerProps) {
  if (!hero.enabled) return null;

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      {hero.bgImageUrl && (
        <Image
          src={hero.bgImageUrl}
          alt={hero.heading}
          fill
          unoptimized
          className="object-cover opacity-55"
        />
      )}

      <div className="relative z-10 mx-auto flex min-h-[420px] max-w-6xl flex-col justify-center px-6 py-16 sm:px-10">
        <div className="max-w-xl space-y-5">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            {hero.heading}
          </h1>

          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
            {hero.subheading}
          </p>

          {hero.buttonText && (
            <div className="pt-1">
              <a
                href={hero.buttonUrl || '#featured-products'}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: 'var(--primary-color)' }}
              >
                <span>{hero.buttonText}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}