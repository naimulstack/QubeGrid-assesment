'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Check, Eye, Plus, Star } from 'lucide-react';
import { MOCK_PRODUCTS } from '@/data/mockData';
import { PreviewMode, Product, ThemeConfig } from '@/types/theme';
import { cn } from '@/lib/utils';

interface FeaturedProductsGridProps {
  config: ThemeConfig['featuredProducts'];
  previewMode: PreviewMode;
  onAddToCart: (productId: string) => void;
  onQuickView: (product: Product) => void;
}

export default function FeaturedProductsGrid({
  config,
  previewMode,
  onAddToCart,
  onQuickView,
}: FeaturedProductsGridProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isMobilePreview = previewMode === 'mobile';

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (!config.enabled) return null;

  const visibleProducts = MOCK_PRODUCTS.filter((item) =>
    config.selectedProductIds.includes(item.id)
  ).slice(0, config.maxDisplay);

  const handleAddClick = (productId: string) => {
    onAddToCart(productId);
    setRecentlyAddedId(productId);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setRecentlyAddedId(null);
    }, 1300);
  };

  return (
    <section
      id="featured-products"
      className={cn(
        'mx-auto max-w-6xl py-10',
        isMobilePreview ? 'px-3' : 'px-4 sm:px-6 sm:py-14'
      )}
    >
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2
            className={cn(
              'font-extrabold tracking-tight',
              isMobilePreview ? 'text-xl' : 'text-2xl sm:text-3xl'
            )}
            style={{ color: 'var(--secondary-color)' }}
          >
            {config.heading}
          </h2>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Showing {visibleProducts.length} selected items
          </p>
        </div>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-sm text-slate-500">
          No products selected. Pick items from the Products tab in the editor.
        </div>
      ) : (
        <div
          className={cn(
            'grid gap-4',
            isMobilePreview
              ? 'grid-cols-2 gap-3'
              : 'grid-cols-2 sm:gap-6 lg:grid-cols-4'
          )}
        >
          {visibleProducts.map((product) => {
            const isAdded = recentlyAddedId === product.id;

            return (
              <div
                key={product.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    {product.badge && (
                      <span
                        className="absolute left-2.5 top-2.5 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
                        style={{ backgroundColor: 'var(--primary-color)' }}
                      >
                        {product.badge}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      title="Quick View"
                      className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-sm hover:bg-white"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </div>

                  <div className={cn(isMobilePreview ? 'p-3' : 'p-4')}>
                    <div className="mb-1 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="truncate">{product.category}</span>
                      <span className="flex shrink-0 items-center gap-0.5 font-semibold text-amber-500">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {product.rating}
                      </span>
                    </div>

                    <h3 className="line-clamp-1 text-xs font-bold text-slate-900 sm:text-sm">
                      {product.title}
                    </h3>

                    <div className="mt-1.5 flex items-center gap-1.5">
                      <span
                        className="text-sm font-extrabold sm:text-base"
                        style={{ color: 'var(--primary-color)' }}
                      >
                        ${product.price.toFixed(2)}
                      </span>
                      {product.compareAtPrice && (
                        <span className="text-[11px] text-slate-400 line-through">
                          ${product.compareAtPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className={cn(isMobilePreview ? 'px-3 pb-3' : 'px-4 pb-4')}>
                  <button
                    type="button"
                    onClick={() => handleAddClick(product.id)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold text-white transition-all hover:opacity-95"
                    style={{
                      backgroundColor: isAdded
                        ? '#059669'
                        : 'var(--secondary-color)',
                    }}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Added to Cart</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}