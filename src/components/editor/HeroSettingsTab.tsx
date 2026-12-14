'use client';

import { ThemeConfig } from '@/types/theme';
import ImageUploaderField from '@/components/ui/ImageUploaderField';
import ToggleSwitch from '@/components/ui/ToggleSwitch';
import { inputClass, labelClass } from '@/lib/styles';

interface HeroSettingsTabProps {
  config: ThemeConfig;
  onUpdate: (updater: (prev: ThemeConfig) => ThemeConfig) => void;
}

export default function HeroSettingsTab({
  config,
  onUpdate,
}: HeroSettingsTabProps) {
  const { hero } = config;

  const updateHero = (patch: Partial<ThemeConfig['hero']>) => {
    onUpdate((prev) => ({
      ...prev,
      hero: { ...prev.hero, ...patch },
    }));
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
        <ToggleSwitch
          checked={hero.enabled}
          onChange={(checked) => updateHero({ enabled: checked })}
          label="Show Hero Banner"
          description="Toggle visibility of the hero section"
        />
      </div>

      <div className="space-y-4">
        <label className="block space-y-1.5">
          <span className={labelClass}>
            Hero Heading
          </span>
          <input
            type="text"
            value={hero.heading}
            placeholder="Main banner title"
            onChange={(e) => updateHero({ heading: e.target.value })}
            className={inputClass}
          />
        </label>

        <label className="block space-y-1.5">
          <span className={labelClass}>
            Hero Subheading
          </span>
          <textarea
            rows={3}
            value={hero.subheading}
            placeholder="Short supporting text"
            onChange={(e) => updateHero({ subheading: e.target.value })}
            className={`${inputClass} text-xs leading-relaxed`}
          />
        </label>

        <label className="block space-y-1.5">
          <span className={labelClass}>
            CTA Button Label
          </span>
          <input
            type="text"
            value={hero.buttonText}
            placeholder="Explore Collection"
            onChange={(e) => updateHero({ buttonText: e.target.value })}
            className={inputClass}
          />
        </label>

        <label className="block space-y-1.5">
          <span className={labelClass}>
            CTA Button Link
          </span>
          <input
            type="text"
            value={hero.buttonUrl}
            placeholder="#featured-products"
            onChange={(e) => updateHero({ buttonUrl: e.target.value })}
            className={`${inputClass} font-mono text-xs`}
          />
        </label>
      </div>

      <ImageUploaderField
        label="Hero Background Image"
        value={hero.bgImageUrl}
        onChange={(newUrl) => updateHero({ bgImageUrl: newUrl })}
        placeholder="https://... or upload banner image"
        cropAspect={3 / 1}
      />
    </div>
  );
}
