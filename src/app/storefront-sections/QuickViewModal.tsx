'use client';

import Image from 'next/image';
import { Plus, Star, X } from 'lucide-react';
import { Product } from '../types/theme';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (productId: string) => void;
}

export default function QuickViewModal({
  product,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm hover:bg-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-square w-full bg-slate-100 md:aspect-auto md:min-h-[320px]">
          <Image
            src={product.image}
            alt={product.title}
            fill
            unoptimized
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>{product.category}</span>
              <span className="flex items-center gap-1 text-amber-500">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {product.rating} ({product.reviewCount})
              </span>
            </div>

            <h3 className="text-xl font-extrabold text-slate-900">
              {product.title}
            </h3>

            <div className="flex items-center gap-2.5">
              <span
                className="text-lg font-extrabold"
                style={{ color: 'var(--primary-color)' }}
              >
                ${product.price.toFixed(2)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-slate-400 line-through">
                  ${product.compareAtPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              {product.description}
            </p>
          </div>

          <div className="mt-6 flex gap-2.5">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product.id);
                onClose();
              }}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-xs font-bold text-white shadow-sm hover:opacity-95"
              style={{ backgroundColor: 'var(--primary-color)' }}
            >
              <Plus className="h-4 w-4" />
              <span>Add to Cart</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}