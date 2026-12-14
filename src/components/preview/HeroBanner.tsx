'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { PreviewMode, ThemeConfig } from '@/types/theme';
import { cn } from '@/lib/utils';

interface HeroBannerProps {
  hero: ThemeConfig['hero'];
  previewMode: PreviewMode;
}

export default function HeroBanner({ hero, previewMode }: HeroBannerProps) {
  if (!hero.enabled) return null;

  const isMobile = previewMode === 'mobile';

  const content = (
    <div className={cn(isMobile ? 'space-y-3' : 'max-w-xl space-y-4')}>
      <h1
        className={cn(
          'font-extrabold tracking-tight',
          isMobile
            ? 'text-2xl leading-snug'
            : 'text-3xl leading-tight sm:text-4xl'
        )}
      >
        {hero.heading}
      </h1>

      <p
        className={cn(
          'leading-relaxed text-slate-200',
          isMobile ? 'text-xs' : 'text-sm sm:text-base'
        )}
      >
        {hero.subheading}
      </p>

      {hero.buttonText && (
        <div className={cn(isMobile ? 'pt-1' : 'pt-2')}>
          <a
            href={hero.buttonUrl || '#featured-products'}
            className={cn(
              'inline-flex items-center justify-center gap-2 rounded-xl font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5',
              isMobile ? 'w-full px-4 py-2.5 text-xs' : 'px-5 py-2.5 text-sm'
            )}
            style={{ backgroundColor: 'var(--primary-color)' }}
          >
            <span>{hero.buttonText}</span>
            <ArrowRight className={cn(isMobile ? 'h-3.5 w-3.5' : 'h-4 w-4')} />
          </a>
        </div>
      )}
    </div>
  );

  // mobile: taller image band on top, text below on a matching dark background
  if (isMobile) {
    return (
      <section className="overflow-hidden bg-slate-950 text-white">
        {hero.bgImageUrl && (
          <div className="relative aspect-[2/1] w-full">
            <Image
              src={hero.bgImageUrl}
              alt={hero.heading}
              fill
              unoptimized
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
          </div>
        )}
        <div className={cn('px-5', hero.bgImageUrl ? 'pb-6 pt-1' : 'py-8')}>
          {content}
        </div>
      </section>
    );
  }

  // desktop: 3:1 banner, same ratio as the crop modal
  return (
    <section className="relative aspect-[3/1] overflow-hidden bg-slate-950 text-white">
      {hero.bgImageUrl && (
        <>
          <Image
            src={hero.bgImageUrl}
            alt={hero.heading}
            fill
            unoptimized
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/45 to-transparent" />
        </>
      )}
      <div className="absolute inset-0 z-10 mx-auto flex max-w-6xl flex-col justify-center px-10">
        {content}
      </div>
    </section>
  );
}
