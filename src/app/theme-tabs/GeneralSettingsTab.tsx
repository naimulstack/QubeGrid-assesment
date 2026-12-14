'use client';

import { useState } from 'react';
import { ArrowDown, ArrowUp, GripVertical, Sparkles } from 'lucide-react';
import {
  FONT_OPTIONS,
  QUICK_PRESETS,
  SECTION_LABELS,
} from '../data/mockData';
import {
  FontName,
  FormField,
  SectionId,
  ThemeConfig,
  ThemePreset,
} from '../types/theme';
import DynamicFormRenderer from '../components/ui/DynamicFormRenderer';
import { cn } from '../lib/utils';

interface GeneralSettingsTabProps {
  config: ThemeConfig;
  onUpdate: (updater: (prev: ThemeConfig) => ThemeConfig) => void;
}

const GENERAL_FORM_FIELDS: FormField[] = [
  {
    name: 'storeName',
    label: 'Store Name',
    type: 'text',
    placeholder: 'Enter store name',
  },
  {
    name: 'primaryColor',
    label: 'Primary Brand Color',
    type: 'color',
  },
  {
    name: 'secondaryColor',
    label: 'Secondary Accent Color',
    type: 'color',
  },
  {
    name: 'fontFamily',
    label: 'Typography Font',
    type: 'select',
    options: FONT_OPTIONS.map((font) => ({
      label: font.label,
      value: font.value,
    })),
  },
];

export default function GeneralSettingsTab({
  config,
  onUpdate,
}: GeneralSettingsTabProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleFieldChange = (name: string, value: string) => {
    onUpdate((prev) => ({
      ...prev,
      general: {
        ...prev.general,
        [name]: name === 'fontFamily' ? (value as FontName) : value,
      },
    }));
  };

  const applyPreset = (preset: ThemePreset) => {
    onUpdate((prev) => ({
      ...prev,
      general: {
        ...prev.general,
        primaryColor: preset.primary,
        secondaryColor: preset.secondary,
        fontFamily: preset.font,
      },
    }));
  };

  const moveSection = (fromIndex: number, toIndex: number) => {
    onUpdate((prev) => {
      if (
        toIndex < 0 ||
        toIndex >= prev.sectionOrder.length ||
        fromIndex === toIndex
      ) {
        return prev;
      }
      const nextOrder = [...prev.sectionOrder];
      const [movedItem] = nextOrder.splice(fromIndex, 1);
      nextOrder.splice(toIndex, 0, movedItem);
      return {
        ...prev,
        sectionOrder: nextOrder,
      };
    });
  };

  const handleDrop = (targetIndex: number) => {
    if (draggedIndex !== null && draggedIndex !== targetIndex) {
      moveSection(draggedIndex, targetIndex);
    }
    setDraggedIndex(null);
  };

  const formValues: Record<string, string> = {
    storeName: config.general.storeName,
    primaryColor: config.general.primaryColor,
    secondaryColor: config.general.secondaryColor,
    fontFamily: config.general.fontFamily,
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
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

      <DynamicFormRenderer
        fields={GENERAL_FORM_FIELDS}
        values={formValues}
        onChange={handleFieldChange}
      />

      <div className="space-y-2.5 border-t border-slate-200 pt-4">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Section Order (Drag or Move)
        </div>

        <div className="space-y-2">
          {config.sectionOrder.map((sectionId: SectionId, idx: number) => {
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
                    disabled={idx === config.sectionOrder.length - 1}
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