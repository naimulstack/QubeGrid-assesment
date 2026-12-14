'use client';

import { FormField, ThemeConfig } from '../types/theme';
import DynamicFormRenderer from '../components/ui/DynamicFormRenderer';
import ImageUploaderField from '../components/ui/ImageUploaderField';
import ToggleSwitch from '../components/ui/ToggleSwitch';

interface HeroSettingsTabProps {
  config: ThemeConfig;
  onUpdate: (updater: (prev: ThemeConfig) => ThemeConfig) => void;
}

const HERO_FORM_FIELDS: FormField[] = [
  {
    name: 'heading',
    label: 'Hero Heading',
    type: 'text',
    placeholder: 'Main banner title',
  },
  {
    name: 'subheading',
    label: 'Hero Subheading',
    type: 'textarea',
    rows: 3,
    placeholder: 'Short supporting text',
  },
  {
    name: 'buttonText',
    label: 'CTA Button Label',
    type: 'text',
    placeholder: 'Explore Collection',
  },
  {
    name: 'buttonUrl',
    label: 'CTA Button Link',
    type: 'text',
    placeholder: '#featured-products',
  },
];

export default function HeroSettingsTab({
  config,
  onUpdate,
}: HeroSettingsTabProps) {
  const { hero } = config;

  const updateHero = (patch: Partial<ThemeConfig['hero']>) => {
    onUpdate((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        ...patch,
      },
    }));
  };

  const handleFieldChange = (name: string, value: string) => {
    updateHero({ [name]: value });
  };

  const formValues: Record<string, string> = {
    heading: hero.heading,
    subheading: hero.subheading,
    buttonText: hero.buttonText,
    buttonUrl: hero.buttonUrl,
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

      <DynamicFormRenderer
        fields={HERO_FORM_FIELDS}
        values={formValues}
        onChange={handleFieldChange}
      />

      <ImageUploaderField
        label="Hero Background Image"
        value={hero.bgImageUrl}
        onChange={(newUrl) => updateHero({ bgImageUrl: newUrl })}
        placeholder="https://... or upload banner image"
      />
    </div>
  );
}