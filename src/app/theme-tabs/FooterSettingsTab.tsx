'use client';

import { Plus, Trash2 } from 'lucide-react';
import { ThemeConfig } from '../types/theme';
import { cn } from '../lib/utils';

interface FooterSettingsTabProps {
  config: ThemeConfig;
  onUpdate: (updater: (prev: ThemeConfig) => ThemeConfig) => void;
}

const smallInputClass = cn(
  'w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800',
  'focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'
);

export default function FooterSettingsTab({
  config,
  onUpdate,
}: FooterSettingsTabProps) {
  const { footer } = config;

  const updateFooter = (patch: Partial<ThemeConfig['footer']>) => {
    onUpdate((prev) => ({
      ...prev,
      footer: {
        ...prev.footer,
        ...patch,
      },
    }));
  };

  const handleSocialChange = (
    id: string,
    field: 'platform' | 'url',
    value: string
  ) => {
    const nextSocials = footer.socials.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    updateFooter({ socials: nextSocials });
  };

  const handleAddSocial = () => {
    const newSocial = {
      id: `soc-${Date.now()}`,
      platform: 'LinkedIn',
      url: 'https://linkedin.com',
    };
    updateFooter({ socials: [...footer.socials, newSocial] });
  };

  const handleRemoveSocial = (id: string) => {
    const nextSocials = footer.socials.filter((item) => item.id !== id);
    updateFooter({ socials: nextSocials });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Brand Story / Description
        </label>
        <textarea
          rows={3}
          value={footer.description}
          onChange={(e) => updateFooter({ description: e.target.value })}
          className={cn(
            'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs leading-relaxed text-slate-800',
            'focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'
          )}
        />
      </div>

      <div className="space-y-3 border-t border-slate-200 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Social Links ({footer.socials.length})
          </span>
          <button
            type="button"
            onClick={handleAddSocial}
            className="flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-600 hover:bg-indigo-100"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Social</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {footer.socials.map((item) => (
            <div
              key={item.id}
              className="space-y-2 rounded-xl border border-slate-200 bg-white p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={item.platform}
                  onChange={(e) =>
                    handleSocialChange(item.id, 'platform', e.target.value)
                  }
                  placeholder="Platform name"
                  className={smallInputClass}
                />
                <button
                  type="button"
                  onClick={() => handleRemoveSocial(item.id)}
                  title="Remove social link"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <input
                type="text"
                value={item.url}
                onChange={(e) =>
                  handleSocialChange(item.id, 'url', e.target.value)
                }
                placeholder="https://..."
                className={cn(smallInputClass, 'font-mono text-[11px]')}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-1.5 border-t border-slate-200 pt-4">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Copyright Notice
        </label>
        <input
          type="text"
          value={footer.copyright}
          onChange={(e) => updateFooter({ copyright: e.target.value })}
          className={cn(
            'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800',
            'focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'
          )}
        />
      </div>
    </div>
  );
}