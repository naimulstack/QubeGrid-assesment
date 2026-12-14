'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Check, Search } from 'lucide-react';
import { MOCK_PRODUCTS } from '../data/mockData';
import { ThemeConfig } from '../types/theme';
import ToggleSwitch from '../components/ui/ToggleSwitch';
import { cn } from '../lib/utils';

interface ProductsSettingsTabProps {
  config: ThemeConfig;
  onUpdate: (updater: (prev: ThemeConfig) => ThemeConfig) => void;
}

export default function ProductsSettingsTab({
  config,
  onUpdate,
}: ProductsSettingsTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const { featuredProducts } = config;

  const updateProducts = (
    patch: Partial<ThemeConfig['featuredProducts']>
  ) => {
    onUpdate((prev) => ({
      ...prev,
      featuredProducts: {
        ...prev.featuredProducts,
        ...patch,
      },
    }));
  };

  const toggleProductSelection = (productId: string) => {
    const exists = featuredProducts.selectedProductIds.includes(productId);
    const nextIds = exists
      ? featuredProducts.selectedProductIds.filter((id) => id !== productId)
      : [...featuredProducts.selectedProductIds, productId];

    updateProducts({ selectedProductIds: nextIds });
  };

  const filteredProducts = MOCK_PRODUCTS.filter((product) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      product.title.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
        <ToggleSwitch
          checked={featuredProducts.enabled}
          onChange={(checked) => updateProducts({ enabled: checked })}
          label="Show Featured Products"
          description="Display product grid on storefront"
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Section Heading
        </label>
        <input
          type="text"
          value={featuredProducts.heading}
          onChange={(e) => updateProducts({ heading: e.target.value })}
          className={cn(
            'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800',
            'focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'
          )}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Max Products to Display
          </label>
          <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-bold text-indigo-600">
            {featuredProducts.maxDisplay} items
          </span>
        </div>

        <input
          type="range"
          min={2}
          max={8}
          value={featuredProducts.maxDisplay}
          onChange={(e) =>
            updateProducts({ maxDisplay: Number(e.target.value) })
          }
          className="h-2 w-full cursor-pointer accent-indigo-600"
        />
      </div>

      <div className="space-y-3 border-t border-slate-200 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Select Products ({featuredProducts.selectedProductIds.length} chosen)
          </span>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or category..."
            className={cn(
              'w-full rounded-xl border border-slate-200 bg-white py-2 pl-8 pr-3 text-xs font-medium text-slate-800',
              'focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'
            )}
          />
        </div>

        <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
          {filteredProducts.map((product) => {
            const isSelected =
              featuredProducts.selectedProductIds.includes(product.id);

            return (
              <button
                key={product.id}
                type="button"
                onClick={() => toggleProductSelection(product.id)}
                className={cn(
                  'flex w-full items-center justify-between rounded-xl border p-2 text-left transition-all',
                  isSelected
                    ? 'border-indigo-500 bg-indigo-50/50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                )}
              >
                <div className="flex items-center gap-2.5">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">
                      {product.title}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {product.category} · ${product.price}
                    </div>
                  </div>
                </div>

                <div
                  className={cn(
                    'flex h-5 w-5 items-center justify-center rounded-md border',
                    isSelected
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-300 bg-white'
                  )}
                >
                  {isSelected && <Check className="h-3 w-3" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}