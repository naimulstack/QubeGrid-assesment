'use client';

import Image from 'next/image';
import { Eye, Plus, Star } from 'lucide-react';
import { MOCK_PRODUCTS } from '../data/mockCatalog';
import { Product, ThemeConfig } from '../types/theme';

interface FeaturedProductsGridProps {
  config: ThemeConfig['featuredProducts'];
  onAddToCart: (productId: string) => void;
  onQuickView: (product: Product) => void;
}

export default function FeaturedProductsGrid({
  config,
  onAddToCart,
  onQuickView,
}: FeaturedProductsGridProps) {
  if (!config.enabled) return null;

  const visibleProducts = MOCK_PRODUCTS.filter((item) =>
    config.selectedProductIds.includes(item.id)
  ).slice(0, config.maxDisplay);

  return (
    <section
      id="featured-products"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6"
    >
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2
            className="text-2xl font-extrabold tracking-tight sm:text-3xl"
            style={{ color: 'var(--secondary-color)' }}
          >
            {config.heading}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Showing {visibleProducts.length} selected items
          </p>
        </div>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-sm text-slate-500">
          No products selected. Pick items from the Products tab in the editor.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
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
                      className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white"
                      style={{ backgroundColor: 'var(--primary-color)' }}
                    >
                      {product.badge}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    title="Quick View"
                    className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-sm hover:bg-white"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                </div>

                <div className="p-4">
                  <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
                    <span>{product.category}</span>
                    <span className="flex items-center gap-1 font-semibold text-amber-500">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {product.rating}
                    </span>
                  </div>

                  <h3 className="line-clamp-1 text-sm font-bold text-slate-900">
                    {product.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-2">
                    <span
                      className="text-base font-extrabold"
                      style={{ color: 'var(--primary-color)' }}
                    >
                      ${product.price.toFixed(2)}
                    </span>
                    {product.compareAtPrice && (
                      <span className="text-xs text-slate-400 line-through">
                        ${product.compareAtPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4">
                <button
                  type="button"
                  onClick={() => onAddToCart(product.id)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-95"
                  style={{ backgroundColor: 'var(--secondary-color)' }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}