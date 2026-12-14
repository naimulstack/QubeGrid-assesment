'use client';

import {
  Check,
  Code2,
  Download,
  Layers,
  Monitor,
  Redo2,
  RotateCcw,
  Smartphone,
  Undo2,
} from 'lucide-react';
import { PreviewMode } from '../types/theme';
import { cn } from '../lib/utils';

interface StudioHeaderProps {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  previewMode: PreviewMode;
  onChangePreviewMode: (mode: PreviewMode) => void;
  hasUnsavedChanges: boolean;
  onSave: () => void;
  onExportJson: () => void;
  onOpenCssModal: () => void;
  onOpenResetModal: () => void;
}

export default function StudioHeader({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  previewMode,
  onChangePreviewMode,
  hasUnsavedChanges,
  onSave,
  onExportJson,
  onOpenCssModal,
  onOpenResetModal,
}: StudioHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
            <Layers className="h-4 w-4 text-indigo-400" />
          </div>
          <div className="leading-tight">
            <div className="text-xs font-extrabold tracking-wide text-slate-900">
              QUBEGRID
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Theme Studio
            </div>
          </div>
        </div>

        <div className="ml-2 flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title="Undo (Ctrl+Z)"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-700 hover:bg-white disabled:cursor-not-allowed disabled:opacity-35"
          >
            <Undo2 className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            title="Redo (Ctrl+Y)"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-700 hover:bg-white disabled:cursor-not-allowed disabled:opacity-35"
          >
            <Redo2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="hidden items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 md:flex">
        <button
          type="button"
          onClick={() => onChangePreviewMode('desktop')}
          className={cn(
            'flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-all',
            previewMode === 'desktop'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-800'
          )}
        >
          <Monitor className="h-3.5 w-3.5" />
          <span>Desktop</span>
        </button>

        <button
          type="button"
          onClick={() => onChangePreviewMode('mobile')}
          className={cn(
            'flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-all',
            previewMode === 'mobile'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-800'
          )}
        >
          <Smartphone className="h-3.5 w-3.5" />
          <span>Mobile</span>
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenCssModal}
          title="View CSS Tokens"
          className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:flex"
        >
          <Code2 className="h-3.5 w-3.5 text-indigo-600" />
          <span>CSS</span>
        </button>

        <button
          type="button"
          onClick={onExportJson}
          title="Export Theme JSON"
          className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:flex"
        >
          <Download className="h-3.5 w-3.5 text-slate-600" />
          <span>Export</span>
        </button>

        <button
          type="button"
          onClick={onOpenResetModal}
          title="Reset to Default"
          className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">Reset</span>
        </button>

        <button
          type="button"
          onClick={onSave}
          className={cn(
            'flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition-all',
            hasUnsavedChanges
              ? 'bg-indigo-600 hover:bg-indigo-700'
              : 'bg-emerald-600 hover:bg-emerald-700'
          )}
        >
          <Check className="h-3.5 w-3.5" />
          <span>{hasUnsavedChanges ? 'Save Changes' : 'Saved'}</span>
        </button>
      </div>
    </header>
  );
}