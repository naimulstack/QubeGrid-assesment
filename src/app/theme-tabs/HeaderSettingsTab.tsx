'use client';

import { Plus, Trash2 } from 'lucide-react';
import { ThemeConfig } from '../types/theme';
import ImageUploaderField from '../components/ui/ImageUploaderField';
import ToggleSwitch from '../components/ui/ToggleSwitch';
import { cn } from '../lib/utils';

interface HeaderSettingsTabProps {
  config: ThemeConfig;
  onUpdate: (updater: (prev: ThemeConfig) => ThemeConfig) => void;
}

const smallInputClass = cn(
  'w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800',
  'focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'
);

export default function HeaderSettingsTab({
  config,
  onUpdate,
}: HeaderSettingsTabProps) {
  const { header } = config;

  const updateHeader = (patch: Partial<ThemeConfig['header']>) => {
    onUpdate((prev) => ({
      ...prev,
      header: {
        ...prev.header,
        ...patch,
      },
    }));
  };

  const handleNavChange = (
    id: string,
    field: 'label' | 'url',
    value: string
  ) => {
    const nextNavItems = header.navItems.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    updateHeader({ navItems: nextNavItems });
  };

  const handleAddNavItem = () => {
    const newItem = {
      id: `nav-${Date.now()}`,
      label: 'New Link',
      url: '#collection',
    };
    updateHeader({ navItems: [...header.navItems, newItem] });
  };

  const handleRemoveNavItem = (id: string) => {
    const nextNavItems = header.navItems.filter((item) => item.id !== id);
    updateHeader({ navItems: nextNavItems });
  };

  return (
    <div className="space-y-6">
      <ImageUploaderField
        label="Brand Logo Image (Optional)"
        value={header.logoUrl}
        onChange={(newUrl) => updateHeader({ logoUrl: newUrl })}
        placeholder="https://... or upload logo"
      />

      <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
        <ToggleSwitch
          checked={header.showAnnouncement}
          onChange={(checked) => updateHeader({ showAnnouncement: checked })}
          label="Announcement Bar"
          description="Show top promo message above header"
        />

        {header.showAnnouncement && (
          <div className="space-y-1.5 pt-1">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Announcement Text
            </label>
            <input
              type="text"
              value={header.announcementText}
              onChange={(e) => updateHeader({ announcementText: e.target.value })}
              className={smallInputClass}
            />
          </div>
        )}
      </div>

      <div className="space-y-3 border-t border-slate-200 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Navigation Links ({header.navItems.length})
          </span>
          <button
            type="button"
            onClick={handleAddNavItem}
            className="flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-600 hover:bg-indigo-100"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Link</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {header.navItems.map((item) => (
            <div
              key={item.id}
              className="space-y-2 rounded-xl border border-slate-200 bg-white p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) =>
                    handleNavChange(item.id, 'label', e.target.value)
                  }
                  placeholder="Link label"
                  className={smallInputClass}
                />
                <button
                  type="button"
                  onClick={() => handleRemoveNavItem(item.id)}
                  title="Remove link"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <input
                type="text"
                value={item.url}
                onChange={(e) => handleNavChange(item.id, 'url', e.target.value)}
                placeholder="#section or https://..."
                className={cn(smallInputClass, 'font-mono text-[11px]')}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}