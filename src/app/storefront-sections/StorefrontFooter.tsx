'use client';

import { ThemeConfig } from '../types/theme';

interface StorefrontFooterProps {
  config: ThemeConfig;
}

export default function StorefrontFooter({ config }: StorefrontFooterProps) {
  const { general, footer } = config;

  return (
    <footer
      className="mt-12 text-slate-300"
      style={{ backgroundColor: 'var(--secondary-color)' }}
    >
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 md:grid-cols-3">
          <div className="space-y-3 md:col-span-2">
            <div className="text-lg font-extrabold tracking-tight text-white">
              {general.storeName || 'STORE'}
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
              {footer.description}
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white/80">
              Follow Us
            </div>
            <div className="flex flex-wrap gap-2">
              {footer.socials.map((item) => (
                <a
                  key={item.id}
                  href={item.url || '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/15"
                >
                  {item.platform}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 text-xs text-slate-400">{footer.copyright}</div>
      </div>
    </footer>
  );
}