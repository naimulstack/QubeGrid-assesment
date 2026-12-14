'use client';

import { ReactNode } from 'react';
import { PreviewMode } from '../types/theme';
import { cn } from '../lib/utils';

interface DeviceFrameProps {
  mode: PreviewMode;
  children: ReactNode;
}

export default function DeviceFrame({ mode, children }: DeviceFrameProps) {
  if (mode === 'mobile') {
    return (
      <div className="flex justify-center py-6 px-4 transition-all duration-300">
        <div className="w-full max-w-[390px] overflow-hidden rounded-[36px] border-[10px] border-slate-900 bg-white shadow-2xl">
          <div className="mx-auto my-2 h-1.5 w-16 rounded-full bg-slate-800" />
          <div className="max-h-[780px] overflow-y-auto bg-white">
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 transition-all duration-300">
      <div
        className={cn(
          'mx-auto max-w-[1280px] overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm'
        )}
      >
        {children}
      </div>
    </div>
  );
}