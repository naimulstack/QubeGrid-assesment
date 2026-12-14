'use client';

import { Switch } from './switch';

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
}

export default function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
}: ToggleSwitchProps) {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="pr-4">
        <div className="text-sm font-semibold text-slate-800">{label}</div>
        {description && (
          <div className="mt-0.5 text-xs text-slate-500">{description}</div>
        )}
      </div>

      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}