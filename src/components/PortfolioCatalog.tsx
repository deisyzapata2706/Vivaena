import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  AROMA_CATEGORIES,
  AROMA_PRODUCTS,
  AromaCategory,
  AromaProduct,
  OLFACTORY_FAMILIES,
  OlfactoryFamily,
  ProductVariant,
} from '../data/aromas';
import { ProductCard } from './ProductCard';

interface PortfolioCatalogProps {
  onSelectProduct: (product: AromaProduct) => void;
  onQuickAdd: (product: AromaProduct, variant: ProductVariant) => void;
}

export function PortfolioCatalog({
  onSelectProduct,
  onQuickAdd,
}: PortfolioCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | AromaCategory>('Todos');
  const [selectedFamily, setSelectedFamily] = useState<'Todas' | OlfactoryFamily>('Todas');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return AROMA_PRODUCTS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Todos' || item.category === selectedCategory;
      const matchesFamily =
        selectedFamily === 'Todas' || item.family === selectedFamily;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.family.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q) ||
        item.notes.salida.toLowerCase().includes(q) ||
        item.notes.corazon.toLowerCase().includes(q) ||
        item.notes.fondo.toLowerCase().includes(q);
      return matchesCategory && matchesFamily && matchesQuery;
    });
  }, [selectedCategory, selectedFamily, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory('Todos');
    setSelectedFamily('Todas');
    setSearchQuery('');
  };

  return (
    <section
      id="coleccion"
      className="max-w-[1200px] mx-auto px-6 py-12 lg:py-16 scroll-mt-16"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs tracking-wide text-[#5E5A52] mb-2">
            Catálogo de Esencias · Lote Actual
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171614] tracking-tight text-balance">
            Colección Botánica
          </h2>
        </div>

        {/* Search & Family Filter */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#5E5A52] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar nota, madera, origen..."
              aria-label="Buscar aromas y notas olfativas"
              className="w-full sm:w-64 pl-9 pr-8 py-2 text-sm bg-white border border-[#DFDBD2] rounded-md text-[#171614] placeholder:text-[#847E73] focus:outline-none focus:border-[#1F3A2E]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5E5A52] hover:text-[#171614] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <select
            value={selectedFamily}
            onChange={(e) => setSelectedFamily(e.target.value as 'Todas' | OlfactoryFamily)}
            aria-label="Filtrar por familia olfativa"
            className="px-3 py-2 text-sm bg-white border border-[#DFDBD2] rounded-md text-[#171614] focus:outline-none focus:border-[#1F3A2E] cursor-pointer"
          >
            {OLFACTORY_FAMILIES.map((family) => (
              <option key={family} value={family}>
                {family === 'Todas' ? 'Familia: Todas' : `Familia: ${family}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Category Segmented Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-8 border-b border-[#E3DFD7]">
        {AROMA_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3A2E] ${
                active
                  ? 'bg-[#1F3A2E] text-[#F7F6F3]'
                  : 'text-[#5E5A52] hover:text-[#171614] hover:bg-[#EFECE6]'
              }`}
            >
              {category}
            </button>
          );
        })}

        <span className="ml-auto pl-4 text-xs text-[#5E5A52] whitespace-nowrap shrink-0 tabular-nums">
          {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'creación' : 'creaciones'}
        </span>
      </div>

      {/* 3-Column Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 px-6 text-center bg-[#EFECE6]/60 rounded-xl border border-[#E3DFD7]">
          <p className="font-display text-2xl text-[#171614] mb-2">
            Ninguna esencia coincide con tu búsqueda
          </p>
          <p className="text-sm text-[#5E5A52] mb-6">
            Prueba otra nota olfativa o restablece los filtros de la colección.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 text-sm font-medium bg-[#1F3A2E] text-[#F7F6F3] rounded-md hover:bg-[#162920] transition-colors cursor-pointer"
          >
            Mostrar toda la colección
          </button>
        </div>
      )}
    </section>
  );
}
