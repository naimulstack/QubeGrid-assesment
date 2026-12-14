'use client';

import { FormField } from '../../types/theme';
import { cn } from '../../lib/utils';

interface DynamicFormRendererProps {
  fields: FormField[];
  values: Record<string, string>;
  onChange: (fieldName: string, value: string) => void;
}

const inputBaseClass = cn(
  'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800',
  'focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'
);

export default function DynamicFormRenderer({
  fields,
  values,
  onChange,
}: DynamicFormRendererProps) {
  return (
    <div className="space-y-4">
      {fields.map((field) => {
        const currentValue = values[field.name] ?? '';

        if (field.type === 'text') {
          return (
            <div key={field.name} className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {field.label}
              </label>
              <input
                type="text"
                value={currentValue}
                placeholder={field.placeholder || ''}
                onChange={(e) => onChange(field.name, e.target.value)}
                className={inputBaseClass}
              />
            </div>
          );
        }

        if (field.type === 'textarea') {
          return (
            <div key={field.name} className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {field.label}
              </label>
              <textarea
                rows={field.rows || 3}
                value={currentValue}
                placeholder={field.placeholder || ''}
                onChange={(e) => onChange(field.name, e.target.value)}
                className={cn(inputBaseClass, 'text-xs leading-relaxed')}
              />
            </div>
          );
        }

        if (field.type === 'color') {
          return (
            <div key={field.name} className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {field.label}
              </label>
              <div className="flex items-center gap-2.5">
                <input
                  type="color"
                  value={currentValue || '#000000'}
                  onChange={(e) => onChange(field.name, e.target.value)}
                  className="h-10 w-12 cursor-pointer rounded-xl border border-slate-200 bg-white p-1"
                />
                <input
                  type="text"
                  value={currentValue}
                  onChange={(e) => onChange(field.name, e.target.value)}
                  className={cn(
                    inputBaseClass,
                    'flex-1 font-mono text-xs font-semibold uppercase'
                  )}
                />
              </div>
            </div>
          );
        }

        if (field.type === 'select') {
          return (
            <div key={field.name} className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {field.label}
              </label>
              <select
                value={currentValue}
                onChange={(e) => onChange(field.name, e.target.value)}
                className={cn(inputBaseClass, 'text-xs font-semibold')}
              >
                {(field.options || []).map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}