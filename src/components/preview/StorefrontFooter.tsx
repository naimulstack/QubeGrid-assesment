'use client';

import { PreviewMode, ThemeConfig } from '@/types/theme';
import { cn } from '@/lib/utils';

interface StorefrontFooterProps {
  config: ThemeConfig;
  previewMode: PreviewMode;
}

export default function StorefrontFooter({
  config,
  previewMode,
}: StorefrontFooterProps) {
  const { general, footer } = config;
  const isMobile = previewMode === 'mobile';

  return (
    <footer
      className={cn('text-slate-300', isMobile ? 'mt-8' : 'mt-12')}
      style={{ backgroundColor: 'var(--secondary-color)' }}
    >
      <div
        className={cn(
          'mx-auto max-w-6xl',
          isMobile ? 'px-5 py-8' : 'px-6 py-12'
        )}
      >
        <div
          className={cn(
            'grid grid-cols-1 border-b border-white/10',
            isMobile ? 'gap-6 pb-6' : 'gap-8 pb-10 md:grid-cols-3'
          )}
        >
          <div
            className={cn(
              isMobile ? 'space-y-2' : 'space-y-3',
              !isMobile && 'md:col-span-2'
            )}
          >
            <div
              className={cn(
                'font-extrabold tracking-tight text-white',
                isMobile ? 'text-base' : 'text-lg'
              )}
            >
              {general.storeName || 'STORE'}
            </div>
            <p
              className={cn(
                'max-w-md leading-relaxed text-slate-300',
                isMobile ? 'text-[11px]' : 'text-xs sm:text-sm'
              )}
            >
              {footer.description}
            </p>
          </div>

          <div className={cn(isMobile ? 'space-y-2' : 'space-y-3')}>
            <div
              className={cn(
                'font-bold uppercase tracking-wider text-white/80',
                isMobile ? 'text-[10px]' : 'text-xs'
              )}
            >
              Follow Us
            </div>
            <div className="flex flex-wrap gap-2">
              {footer.socials.map((item) => (
                <a
                  key={item.id}
                  href={item.url || '#'}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    'rounded-lg border border-white/15 bg-white/5 font-semibold text-white transition-colors hover:bg-white/15',
                    isMobile ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'
                  )}
                >
                  {item.platform}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className={cn(
            'text-slate-400',
            isMobile ? 'pt-4 text-[10px]' : 'pt-6 text-xs'
          )}
        >
          {footer.copyright}
        </div>
      </div>
    </footer>
  );
}
