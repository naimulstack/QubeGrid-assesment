'use client';

import { Plus, Trash2 } from 'lucide-react';
import { ThemeConfig } from '@/types/theme';
import { cn } from '@/lib/utils';
import { inputClass, labelClass, smallInputClass } from '@/lib/styles';

interface FooterSettingsTabProps {
  config: ThemeConfig;
  onUpdate: (updater: (prev: ThemeConfig) => ThemeConfig) => void;
}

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
        <label className={cn('block', labelClass)}>
          Brand Story / Description
        </label>
        <textarea
          rows={3}
          value={footer.description}
          onChange={(e) => updateFooter({ description: e.target.value })}
          className={cn(inputClass, 'text-xs leading-relaxed')}
        />
      </div>

      <div className="space-y-3 border-t border-slate-200 pt-4">
        <div className="flex items-center justify-between">
          <span className={labelClass}>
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
        <label className={cn('block', labelClass)}>
          Copyright Notice
        </label>
        <input
          type="text"
          value={footer.copyright}
          onChange={(e) => updateFooter({ copyright: e.target.value })}
          className={cn(inputClass, 'text-xs')}
        />
      </div>
    </div>
  );
}