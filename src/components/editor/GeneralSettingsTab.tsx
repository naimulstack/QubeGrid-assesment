'use client';

import { useState } from 'react';
import { ArrowDown, ArrowUp, GripVertical, Sparkles } from 'lucide-react';
import { FONT_OPTIONS, QUICK_PRESETS, SECTION_LABELS } from '@/data/mockData';
import { FontName, ThemeConfig, ThemePreset } from '@/types/theme';
import { cn } from '@/lib/utils';
import { inputClass, labelClass } from '@/lib/styles';

interface GeneralSettingsTabProps {
  config: ThemeConfig;
  onUpdate: (updater: (prev: ThemeConfig) => ThemeConfig) => void;
}

export default function GeneralSettingsTab({
  config,
  onUpdate,
}: GeneralSettingsTabProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const { general, sectionOrder } = config;

  const updateGeneral = (patch: Partial<ThemeConfig['general']>) => {
    onUpdate((prev) => ({
      ...prev,
      general: { ...prev.general, ...patch },
    }));
  };

  const applyPreset = (preset: ThemePreset) => {
    updateGeneral({
      primaryColor: preset.primary,
      secondaryColor: preset.secondary,
      fontFamily: preset.font,
    });
  };

  const moveSection = (from: number, to: number) => {
    if (to < 0 || to >= sectionOrder.length || from === to) return;

    onUpdate((prev) => {
      const order = [...prev.sectionOrder];
      const [moved] = order.splice(from, 1);
      order.splice(to, 0, moved);
      return { ...prev, sectionOrder: order };
    });
  };

  const handleDrop = (targetIndex: number) => {
    if (draggedIndex !== null && draggedIndex !== targetIndex) {
      moveSection(draggedIndex, targetIndex);
    }
    setDraggedIndex(null);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <div className={cn('flex items-center gap-1.5', labelClass)}>
          <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
          <span>Quick Theme Presets</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {QUICK_PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => applyPreset(preset)}
              className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-2.5 text-left transition-all hover:border-indigo-300 hover:bg-slate-50"
            >
              <div className="mb-1.5 flex items-center gap-1.5">
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/10"
                  style={{ backgroundColor: preset.primary }}
                />
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/10"
                  style={{ backgroundColor: preset.secondary }}
                />
              </div>
              <span className="text-xs font-bold text-slate-800">
                {preset.name}
              </span>
              <span className="text-[10px] text-slate-500">{preset.font}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <label className="block space-y-1.5">
          <span className={labelClass}>
            Store Name
          </span>
          <input
            type="text"
            value={general.storeName}
            placeholder="Enter store name"
            onChange={(e) => updateGeneral({ storeName: e.target.value })}
            className={inputClass}
          />
        </label>

        <div className="space-y-1.5">
          <span className={labelClass}>
            Primary Brand Color
          </span>
          <div className="flex items-center gap-2.5">
            <input
              type="color"
              value={general.primaryColor}
              onChange={(e) => updateGeneral({ primaryColor: e.target.value })}
              className="h-10 w-12 cursor-pointer rounded-xl border border-slate-200 bg-white p-1"
            />
            <input
              type="text"
              value={general.primaryColor}
              onChange={(e) => updateGeneral({ primaryColor: e.target.value })}
              className={cn(inputClass, 'flex-1 font-mono text-xs uppercase')}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <span className={labelClass}>
            Secondary Accent Color
          </span>
          <div className="flex items-center gap-2.5">
            <input
              type="color"
              value={general.secondaryColor}
              onChange={(e) => updateGeneral({ secondaryColor: e.target.value })}
              className="h-10 w-12 cursor-pointer rounded-xl border border-slate-200 bg-white p-1"
            />
            <input
              type="text"
              value={general.secondaryColor}
              onChange={(e) => updateGeneral({ secondaryColor: e.target.value })}
              className={cn(inputClass, 'flex-1 font-mono text-xs uppercase')}
            />
          </div>
        </div>

        <label className="block space-y-1.5">
          <span className={labelClass}>
            Typography Font
          </span>
          <select
            value={general.fontFamily}
            onChange={(e) =>
              updateGeneral({ fontFamily: e.target.value as FontName })
            }
            className={cn(inputClass, 'text-xs font-semibold')}
          >
            {FONT_OPTIONS.map((font) => (
              <option key={font.value} value={font.value}>
                {font.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="space-y-2.5 border-t border-slate-200 pt-4">
        <div className={labelClass}>
          Section Order (Drag or Move)
        </div>

        <div className="space-y-2">
          {sectionOrder.map((sectionId, idx) => {
            const meta = SECTION_LABELS[sectionId];

            return (
              <div
                key={sectionId}
                draggable
                onDragStart={() => setDraggedIndex(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(idx)}
                className={cn(
                  'flex items-center justify-between rounded-xl border bg-white px-3 py-2.5 transition-all',
                  draggedIndex === idx
                    ? 'border-indigo-400 bg-indigo-50/40'
                    : 'border-slate-200 hover:border-slate-300'
                )}
              >
                <div className="flex items-center gap-2.5">
                  <GripVertical className="h-4 w-4 cursor-grab text-slate-400" />
                  <div>
                    <div className="text-xs font-bold text-slate-800">
                      {meta.title}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {meta.subtitle}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveSection(idx, idx - 1)}
                    title="Move up"
                    className="rounded-lg p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === sectionOrder.length - 1}
                    onClick={() => moveSection(idx, idx + 1)}
                    title="Move down"
                    className="rounded-lg p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
