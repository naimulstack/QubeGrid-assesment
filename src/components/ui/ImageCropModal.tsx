'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

interface ImageCropModalProps {
  src: string;
  aspect: number;
  onCancel: () => void;
  onApply: (dataUrl: string) => void;
}

interface Point {
  x: number;
  y: number;
}

const OUTPUT_WIDTH = 1800;

export default function ImageCropModal({
  src,
  aspect,
  onCancel,
  onApply,
}: ImageCropModalProps) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [zoom, setZoom] = useState(1);
  const [focus, setFocus] = useState<Point>({ x: 0, y: 0 });
  const dragRef = useRef<{
    startX: number;
    startY: number;
    focus: Point;
  } | null>(null);

  // measure the crop frame once it's rendered
  const measure = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setBox({ w: rect.width, h: rect.height });
  }, []);

  // load the image (works for uploads and for pasted URLs)
  useEffect(() => {
    let cancelled = false;

    const load = (useCors: boolean) => {
      const img = new Image();
      if (useCors) img.crossOrigin = 'anonymous';

      img.onload = () => {
        if (cancelled) return;
        setImage(img);
        setError(null);
        setZoom(1);
        setFocus({ x: img.width / 2, y: img.height / 2 });
      };
      // some hosts block CORS: retry without it so the preview still works
      img.onerror = () => {
        if (cancelled) return;
        if (useCors) load(false);
        else setError('Could not load this image.');
      };

      img.src = src;
    };

    load(true);
    return () => {
      cancelled = true;
    };
  }, [src]);

  const baseScale =
    image && box.w && box.h
      ? Math.max(box.w / image.width, box.h / image.height)
      : 1;
  const scale = baseScale * zoom;

  // don't let the frame move outside the image
  const clampFocus = (point: Point, s: number): Point => {
    if (!image || !box.w) return point;
    const halfW = box.w / (2 * s);
    const halfH = box.h / (2 * s);

    return {
      x: Math.min(Math.max(point.x, halfW), image.width - halfW),
      y: Math.min(Math.max(point.y, halfH), image.height - halfH),
    };
  };

  const safeFocus = image && box.w ? clampFocus(focus, scale) : focus;

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!image) return;
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      focus: safeFocus,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const drag = dragRef.current;
    if (!drag || !image) return;

    setFocus(
      clampFocus(
        {
          x: drag.focus.x - (e.clientX - drag.startX) / scale,
          y: drag.focus.y - (e.clientY - drag.startY) / scale,
        },
        scale
      )
    );
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const handleZoom = (value: number) => {
    setZoom(value);
    setFocus((prev) => clampFocus(prev, baseScale * value));
  };

  const outHeight = Math.round(OUTPUT_WIDTH / aspect);

  const handleApply = () => {
    if (!image || !box.w) return;

    const f = clampFocus(focus, scale);
    const canvas = document.createElement('canvas');
    canvas.width = OUTPUT_WIDTH;
    canvas.height = outHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(
      image,
      f.x - box.w / (2 * scale),
      f.y - box.h / (2 * scale),
      box.w / scale,
      box.h / scale,
      0,
      0,
      OUTPUT_WIDTH,
      outHeight
    );

    try {
      onApply(canvas.toDataURL('image/jpeg', 0.85));
    } catch {
      setError(
        "This host doesn't allow image editing. Download the image and upload it instead."
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
      <div className="w-full max-w-[560px] rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">
              Crop Banner Image
            </h3>
            <p className="text-xs text-slate-500">
              This frame is exactly what the hero banner shows. Drag to move,
              zoom to resize.
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            title="Close"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={measure}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative mt-4 w-full cursor-grab touch-none select-none overflow-hidden rounded-xl border border-slate-300 bg-slate-100 active:cursor-grabbing"
          style={{
            aspectRatio: aspect,
            backgroundImage: `url(${src})`,
            backgroundSize: image
              ? `${image.width * scale}px ${image.height * scale}px`
              : 'cover',
            backgroundPosition: image
              ? `${box.w / 2 - safeFocus.x * scale}px ${
                  box.h / 2 - safeFocus.y * scale
                }px`
              : 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="pointer-events-none absolute inset-0 border-4 border-white/40" />
        </div>

        {error && (
          <p className="mt-2 rounded-lg bg-rose-50 px-3 py-2 text-[11px] font-semibold text-rose-600">
            {error}
          </p>
        )}

        <div className="mt-4 flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-500">Zoom</span>
          <input
            type="range"
            min={1}
            max={3}
            step={0.01}
            value={zoom}
            onChange={(e) => handleZoom(Number(e.target.value))}
            className="h-1.5 flex-1 cursor-pointer accent-indigo-600"
          />
          <span className="w-10 text-right text-xs font-semibold text-slate-600">
            {zoom.toFixed(1)}x
          </span>
        </div>

        <p className="mt-2 text-[11px] font-medium text-slate-500">
          Output: {OUTPUT_WIDTH} × {outHeight} px
        </p>

        <div className="mt-4 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            disabled={!image}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            Apply Crop
          </button>
        </div>
      </div>
    </div>
  );
}
