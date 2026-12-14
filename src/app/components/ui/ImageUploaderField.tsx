'use client';

import { useEffect, useRef } from 'react';
import { Upload, X } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ImageUploaderFieldProps {
  label: string;
  value: string;
  onChange: (newUrl: string) => void;
  placeholder?: string;
}

export default function ImageUploaderField({
  label,
  value,
  onChange,
  placeholder,
}: ImageUploaderFieldProps) {
  const localUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (localUrlRef.current) {
        URL.revokeObjectURL(localUrlRef.current);
      }
    };
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (localUrlRef.current) {
      URL.revokeObjectURL(localUrlRef.current);
    }

    const previewUrl = URL.createObjectURL(file);
    localUrlRef.current = previewUrl;
    onChange(previewUrl);
  };

  const handleClear = () => {
    if (localUrlRef.current && value === localUrlRef.current) {
      URL.revokeObjectURL(localUrlRef.current);
      localUrlRef.current = null;
    }
    onChange('');
  };

  return (
    <div className="space-y-2">
      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
        {label}
      </label>

      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn(
            'flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 placeholder-slate-400',
            'focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'
          )}
        />

        <label
          className={cn(
            'flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700',
            'hover:bg-slate-100'
          )}
        >
          <Upload className="h-3.5 w-3.5 text-indigo-600" />
          <span>Upload</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
        </label>
      </div>

      {value && (
        <div className="relative mt-2 h-24 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
          <img
            src={value}
            alt="Preview"
            className="h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <button
            type="button"
            onClick={handleClear}
            title="Remove image"
            className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-slate-900"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}