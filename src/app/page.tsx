'use client';

import { useEffect, useState } from 'react';
import {
  LayoutGrid,
  Package,
  PanelBottom,
  PanelTop,
  Sliders,
} from 'lucide-react';
import {
  DEFAULT_CONFIG,
  FONT_OPTIONS,
  MOCK_PRODUCTS,
  STORAGE_KEY,
} from '@/data/mockData';
import { useThemeHistory } from '@/hooks/useThemeHistory';
import {
  CartItem,
  EditorTabId,
  PreviewMode,
  Product,
  SectionId,
} from '@/types/theme';
import { cn } from '@/lib/utils';
import StudioHeader from '@/components/StudioHeader';
import GeneralSettingsTab from '@/components/editor/GeneralSettingsTab';
import HeaderSettingsTab from '@/components/editor/HeaderSettingsTab';
import HeroSettingsTab from '@/components/editor/HeroSettingsTab';
import ProductsSettingsTab from '@/components/editor/ProductsSettingsTab';
import FooterSettingsTab from '@/components/editor/FooterSettingsTab';
import StorefrontHeader from '@/components/preview/StorefrontHeader';
import HeroBanner from '@/components/preview/HeroBanner';
import FeaturedProductsGrid from '@/components/preview/FeaturedProductsGrid';
import StorefrontFooter from '@/components/preview/StorefrontFooter';
import DeviceFrame from '@/components/preview/DeviceFrame';
import QuickViewModal from '@/components/preview/QuickViewModal';
import CartDrawer from '@/components/preview/CartDrawer';
import {
  CssTokensModal,
  ResetConfirmModal,
} from '@/components/modals/StudioModals';
import ToastBanner from '@/components/ToastBanner';

const EDITOR_TABS: { id: EditorTabId; label: string; icon: typeof Sliders }[] = [
  { id: 'general', label: 'General', icon: Sliders },
  { id: 'header', label: 'Header', icon: PanelTop },
  { id: 'hero', label: 'Hero', icon: LayoutGrid },
  { id: 'products', label: 'Featured', icon: Package },
  { id: 'footer', label: 'Footer', icon: PanelBottom },
];

const CART_STORAGE_KEY = 'qubegrid_studio_cart';
const DEFAULT_CART: CartItem[] = [{ productId: 'prod-3', qty: 1 }];

function loadCart(): CartItem[] {
  if (typeof window === 'undefined') return DEFAULT_CART;

  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    return saved ? (JSON.parse(saved) as CartItem[]) : DEFAULT_CART;
  } catch {
    return DEFAULT_CART;
  }
}

function loadSavedTheme(): string {
  if (typeof window === 'undefined') return '';

  try {
    return (
      localStorage.getItem(STORAGE_KEY) || JSON.stringify(DEFAULT_CONFIG)
    );
  } catch {
    return JSON.stringify(DEFAULT_CONFIG);
  }
}

export default function ThemeCustomizerPage() {
  const {
    config,
    updateConfig,
    undo,
    redo,
    canUndo,
    canRedo,
    saveToStorage,
    resetConfig,
  } = useThemeHistory();

  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<EditorTabId>('general');
  const [previewMode, setPreviewMode] = useState<PreviewMode>('desktop');
  const [savedSnapshot, setSavedSnapshot] = useState(loadSavedTheme);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [cssModalOpen, setCssModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2400);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // wait for mount so the saved theme loads first and the default theme
  // never flashes on reload
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const currentSerialized = JSON.stringify(config);
  const hasUnsavedChanges = currentSerialized !== savedSnapshot;

  // warn before closing/reloading with unsaved edits
  useEffect(() => {
    if (!hasUnsavedChanges) return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          if (canRedo) {
            e.preventDefault();
            redo();
            setToastMessage('Redid last change');
          }
        } else if (canUndo) {
          e.preventDefault();
          undo();
          setToastMessage('Undid last change');
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        if (canRedo) {
          e.preventDefault();
          redo();
          setToastMessage('Redid last change');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canUndo, canRedo, undo, redo]);

  const handleSave = () => {
    saveToStorage();
    setSavedSnapshot(currentSerialized);
    setToastMessage('Theme saved to localStorage');
  };

  const handleReset = () => {
    resetConfig();
    setSavedSnapshot(JSON.stringify(DEFAULT_CONFIG));
    setToastMessage('Reset theme to default settings');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'qubegrid-theme-config.json';
    link.click();
    URL.revokeObjectURL(url);
    setToastMessage('Exported theme JSON');
  };

  const handleAddToCart = (productId: string) => {
    const product = MOCK_PRODUCTS.find((p) => p.id === productId);
    setCartItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { productId, qty: 1 }];
    });
    setToastMessage(`Added "${product?.title || 'Item'}" to bag`);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setCartOpen(false);
    setToastMessage('Demo order placed & bag cleared');
  };

  const cartCount = cartItems.reduce((total, item) => total + item.qty, 0);

  const selectedFontCss =
    FONT_OPTIONS.find((f) => f.value === config.general.fontFamily)?.css ||
    "var(--font-inter), 'Inter', sans-serif";

  const storefrontThemeVars = {
    '--primary-color': config.general.primaryColor,
    '--secondary-color': config.general.secondaryColor,
    '--font-family': selectedFontCss,
    fontFamily: selectedFontCss,
  } as React.CSSProperties;

  const renderSection = (sectionId: SectionId) => {
    if (sectionId === 'hero') {
      return (
        <HeroBanner
          key="hero"
          hero={config.hero}
          previewMode={previewMode}
        />
      );
    }
    if (sectionId === 'featuredProducts') {
      return (
        <FeaturedProductsGrid
          key="featuredProducts"
          config={config.featuredProducts}
          previewMode={previewMode}
          onAddToCart={handleAddToCart}
          onQuickView={(prod) => setQuickViewProduct(prod)}
        />
      );
    }
    return null;
  };

  if (!mounted) {
    return <div className="min-h-screen bg-slate-100" />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <StudioHeader
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={undo}
        onRedo={redo}
        previewMode={previewMode}
        onChangePreviewMode={setPreviewMode}
        hasUnsavedChanges={hasUnsavedChanges}
        onSave={handleSave}
        onExportJson={handleExportJson}
        onOpenCssModal={() => setCssModalOpen(true)}
        onOpenResetModal={() => setResetModalOpen(true)}
      />

      <div className="flex flex-1 flex-col lg:flex-row">
        <aside className="flex w-full shrink-0 flex-col border-b border-slate-200 bg-white lg:w-[390px] lg:border-b-0 lg:border-r">
          <div className="grid grid-cols-5 border-b border-slate-200 bg-slate-50/80">
            {EDITOR_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex flex-col items-center justify-center gap-1 border-b-2 py-3 text-[11px] font-bold transition-colors',
                    isActive
                      ? 'border-indigo-600 bg-white text-indigo-600'
                      : 'border-transparent text-slate-500 hover:bg-white/60 hover:text-slate-800'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {activeTab === 'general' && (
              <GeneralSettingsTab config={config} onUpdate={updateConfig} />
            )}
            {activeTab === 'header' && (
              <HeaderSettingsTab config={config} onUpdate={updateConfig} />
            )}
            {activeTab === 'hero' && (
              <HeroSettingsTab config={config} onUpdate={updateConfig} />
            )}
            {activeTab === 'products' && (
              <ProductsSettingsTab config={config} onUpdate={updateConfig} />
            )}
            {activeTab === 'footer' && (
              <FooterSettingsTab config={config} onUpdate={updateConfig} />
            )}
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto bg-slate-100">
          <DeviceFrame mode={previewMode}>
            <div style={storefrontThemeVars} className="bg-white text-slate-900">
              <StorefrontHeader
                config={config}
                previewMode={previewMode}
                cartCount={cartCount}
                onOpenCart={() => setCartOpen(true)}
              />

              <main>
                {config.sectionOrder.map((sectionId) =>
                  renderSection(sectionId)
                )}
              </main>

              <StorefrontFooter config={config} previewMode={previewMode} />
            </div>
          </DeviceFrame>
        </main>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      <ResetConfirmModal
        open={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        onConfirm={handleReset}
      />

      <CssTokensModal
        open={cssModalOpen}
        onClose={() => setCssModalOpen(false)}
        config={config}
      />

      <ToastBanner message={toastMessage} />
    </div>
  );
}