'use client';

import Image from 'next/image';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, MOCK_PRODUCTS } from '../data/mockCatalog';
import { CartItem } from '../types/theme';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  if (!open) return null;

  const detailedItems = items
    .map((item) => {
      const product = MOCK_PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = detailedItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.qty,
    0
  );

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const progressPercent = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag
              className="h-5 w-5"
              style={{ color: 'var(--primary-color)' }}
            />
            <h3 className="text-sm font-extrabold text-slate-900">
              Shopping Bag ({detailedItems.reduce((s, i) => s + i.qty, 0)})
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-slate-100 bg-slate-50 px-5 py-3">
          <p className="text-xs font-medium text-slate-700">
            {remainingForFreeShipping === 0
              ? 'You unlocked complimentary express shipping!'
              : `Add $${remainingForFreeShipping.toFixed(2)} more for free shipping`}
          </p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: 'var(--primary-color)',
              }}
            />
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {detailedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-slate-500">
              <ShoppingBag className="mb-2 h-10 w-10 text-slate-300" />
              <p className="text-sm font-semibold text-slate-700">
                Your bag is empty
              </p>
              <p className="mt-1 text-xs">
                Add products from the storefront grid to test the live cart.
              </p>
            </div>
          ) : (
            detailedItems.map(({ product, qty }) => (
              <div
                key={product.id}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-xs font-bold text-slate-900">
                    {product.title}
                  </h4>
                  <p
                    className="mt-0.5 text-xs font-extrabold"
                    style={{ color: 'var(--primary-color)' }}
                  >
                    ${(product.price * qty).toFixed(2)}
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, -1)}
                      className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="text-xs font-bold text-slate-800">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, 1)}
                      className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRemoveItem(product.id)}
                  title="Remove item"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {detailedItems.length > 0 && (
          <div className="space-y-3 border-t border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center justify-between text-sm font-bold text-slate-900">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <button
              type="button"
              onClick={onClearCart}
              className="w-full rounded-xl px-4 py-3 text-xs font-bold text-white shadow-sm hover:opacity-95"
              style={{ backgroundColor: 'var(--primary-color)' }}
            >
              Demo Checkout & Clear Bag
            </button>
          </div>
        )}
      </div>
    </div>
  );
}