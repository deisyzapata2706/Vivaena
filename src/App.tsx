/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { DistillerySection } from './components/DistillerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PortfolioCatalog } from './components/PortfolioCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SelectionDrawer, SelectionItem } from './components/SelectionDrawer';
import { AromaProduct, ProductVariant } from './data/aromas';

const STORAGE_KEY = 'casabruma_selection_v1';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<AromaProduct | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selection, setSelection] = useState<SelectionItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SelectionItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
    } catch {
      // Ignore storage quota errors
    }
  }, [selection]);

  const handleAddToSelection = (
    product: AromaProduct,
    variant: ProductVariant,
    quantity = 1
  ) => {
    setSelection((prev) => {
      const existing = prev.find((item) => item.variant.id === variant.id);
      if (existing) {
        return prev.map((item) =>
          item.variant.id === variant.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, variant, quantity }];
    });
  };

  const handleUpdateQuantity = (variantId: string, delta: number) => {
    setSelection((prev) =>
      prev
        .map((item) =>
          item.variant.id === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (variantId: string) => {
    setSelection((prev) => prev.filter((item) => item.variant.id !== variantId));
  };

  const handleClearSelection = () => {
    setSelection([]);
  };

  const totalCount = selection.reduce((sum, item) => sum + item.quantity, 0);

  const handleExploreClick = () => {
    const el = document.getElementById('coleccion');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F3] text-[#171614]">
      <Header
        selectionCount={totalCount}
        onOpenSelection={() => setDrawerOpen(true)}
      />

      <main className="flex-1">
        <HeroSection onExploreClick={handleExploreClick} />
        <PortfolioCatalog
          onSelectProduct={setSelectedProduct}
          onQuickAdd={(product, variant) => handleAddToSelection(product, variant, 1)}
        />
        <DistillerySection onSelectProduct={setSelectedProduct} />
      </main>

      <ContactSection />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToSelection={handleAddToSelection}
      />

      <SelectionDrawer
        isOpen={drawerOpen}
        items={selection}
        onClose={() => setDrawerOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearSelection={handleClearSelection}
      />
    </div>
  );
}
