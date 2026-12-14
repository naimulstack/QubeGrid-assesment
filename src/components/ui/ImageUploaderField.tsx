'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Crop, Upload, X } from 'lucide-react';
import { labelClass } from '@/lib/styles';
import ImageCropModal from './ImageCropModal';

interface ImageUploaderFieldProps {
  label: string;
  value: string;
  onChange: (newUrl: string) => void;
  placeholder?: string;
  cropAspect?: number;
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

// uploads are stored as data URLs (blob URLs die on reload) and big files get
// scaled down so they still fit inside localStorage
async function fileToStoredUrl(file: File): Promise<string> {
  const dataUrl = await readAsDataUrl(file);
  if (file.size <= 700 * 1024) return dataUrl;

  const img = document.createElement('img');
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Could not load image'));
    img.src = dataUrl;
  });

  const maxSide = 1600;
  const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);

  const ctx = canvas.getContext('2d');
  if (!ctx) return dataUrl;

  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.82);
}

export default function ImageUploaderField({
  label,
  value,
  onChange,
  placeholder,
  cropAspect,
}: ImageUploaderFieldProps) {
  const [pendingSrc, setPendingSrc] = useState<string | null>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      if (cropAspect) {
        setPendingSrc(await readAsDataUrl(file));
      } else {
        onChange(await fileToStoredUrl(file));
      }
    } catch {
      // fall back to nothing if the browser cannot read the file
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className={labelClass}>
        {label}
      </label>

      <div className="flex gap-2">
        <input
          type="text"
          value={value.startsWith('data:') ? '' : value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            value.startsWith('data:') ? 'Uploaded image' : placeholder
          }
          className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />

        <label className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">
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
          <Image
            src={value}
            alt="Preview"
            fill
            unoptimized
            className="object-cover"
          />
          {cropAspect && (
            <button
              type="button"
              onClick={() => setPendingSrc(value)}
              title="Crop & resize image"
              className="absolute left-2 top-2 z-10 flex items-center gap-1 rounded-full bg-slate-900/75 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-slate-900"
            >
              <Crop className="h-3 w-3" />
              <span>Crop</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onChange('')}
            title="Remove image"
            className="absolute right-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-slate-900"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {pendingSrc !== null && cropAspect && (
        <ImageCropModal
          src={pendingSrc}
          aspect={cropAspect}
          onCancel={() => setPendingSrc(null)}
          onApply={(url) => {
            onChange(url);
            setPendingSrc(null);
          }}
        />
      )}
    </div>
  );
}
