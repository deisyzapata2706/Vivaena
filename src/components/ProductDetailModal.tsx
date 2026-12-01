import { Check, Droplets, Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AromaProduct, ProductVariant } from '../data/aromas';
import { BotanicalSpecimenGraphic } from './BotanicalSpecimenGraphic';

interface ProductDetailModalProps {
  product: AromaProduct | null;
  onClose: () => void;
  onAddToSelection: (product: AromaProduct, variant: ProductVariant, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToSelection,
}: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0].id);
      setQuantity(1);
      setAddedFeedback(false);
      setImgError(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const handleAdd = () => {
    onAddToSelection(product, activeVariant, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#171614]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#F7F6F3] rounded-xl border border-[#DFDBD2] shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ficha del producto"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/90 text-[#171614] border border-[#E3DFD7] hover:bg-[#171614] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3A2E]"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left visual & provenance column */}
        <div className="lg:col-span-6 bg-[#EFECE6] flex flex-col justify-between">
          <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 min-h-[280px] overflow-hidden">
            {product.image && !imgError ? (
              <img
                src={product.image}
                alt={product.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : product.image ? (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                <Droplets className="w-8 h-8 text-[#1F3A2E] mb-3" />
                <span className="font-display text-2xl text-[#171614]">{product.name}</span>
              </div>
            ) : (
              <BotanicalSpecimenGraphic />
            )}
          </div>

          <div className="p-6 border-t border-[#E3DFD7] bg-[#EFECE6] text-xs text-[#4A463F] space-y-2">
            <div className="flex justify-between gap-4">
              <span className="text-[#5E5A52]">Origen botánico</span>
              <span className="font-medium text-[#171614] text-right">{product.origin}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#5E5A52]">Método</span>
              <span className="font-medium text-[#171614] text-right">
                {product.extractionMethod}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#5E5A52]">Rendimiento</span>
              <span className="font-medium text-[#171614] text-right">{product.longevity}</span>
            </div>
          </div>
        </div>

        {/* Right contiguous purchase & olfactory module */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="text-xs text-[#5E5A52] mb-2">
              {product.code} · {product.category} · Familia {product.family}
            </div>

            <h2
              id="modal-product-title"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#171614] leading-tight mb-3"
            >
              {product.name}
            </h2>

            <p className="text-sm leading-relaxed text-[#4A463F] mb-6">{product.story}</p>

            {/* Olfactory Pyramid */}
            <div className="border-y border-[#E3DFD7] divide-y divide-[#E3DFD7] mb-6">
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                <span className="text-xs font-medium text-[#5E5A52] shrink-0">
                  Notas de salida
                </span>
                <span className="text-[#171614] sm:text-right">{product.notes.salida}</span>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                <span className="text-xs font-medium text-[#5E5A52] shrink-0">
                  Notas de corazón
                </span>
                <span className="text-[#171614] sm:text-right">{product.notes.corazon}</span>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                <span className="text-xs font-medium text-[#5E5A52] shrink-0">
                  Notas de fondo
                </span>
                <span className="text-[#171614] sm:text-right">{product.notes.fondo}</span>
              </div>
            </div>

            {/* Spaces & Usage */}
            <div className="mb-6 space-y-2 text-xs text-[#4A463F]">
              <p>
                <span className="font-medium text-[#171614]">Espacios sugeridos:</span>{' '}
                {product.recommendedSpaces.join(' · ')} (Intensidad {product.intensity})
              </p>
              <p>
                <span className="font-medium text-[#171614]">Modo de uso:</span> {product.usage}
              </p>
            </div>

            {/* Variant selector */}
            <div className="mb-5">
              <div className="flex items-center justify-between text-xs text-[#5E5A52] mb-2">
                <span>Presentación disponible</span>
                <span className="tabular-nums">Ref. {activeVariant.sku}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {product.variants.map((variant) => {
                  const active = variant.id === activeVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`px-3 py-2.5 rounded-md border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3A2E] ${
                        active
                          ? 'border-[#1F3A2E] bg-[#1F3A2E] text-[#F7F6F3]'
                          : 'border-[#DFDBD2] bg-white text-[#171614] hover:border-[#1F3A2E]'
                      }`}
                    >
                      <div className="text-xs font-medium truncate">{variant.label}</div>
                      <div
                        className={`text-xs tabular-nums mt-0.5 ${
                          active ? 'text-[#E3DFD7]' : 'text-[#5E5A52]'
                        }`}
                      >
                        ${variant.price} USD
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contiguous purchase action bar */}
          <div className="pt-4 border-t border-[#E3DFD7] flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs text-[#5E5A52]">Precio por unidad</div>
              <div className="text-2xl font-semibold text-[#171614] tabular-nums">
                ${activeVariant.price * quantity} USD
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#DFDBD2] bg-white rounded-md">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Disminuir cantidad"
                  className="p-2.5 text-[#171614] hover:bg-[#EFECE6] rounded-l-md transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-9 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Aumentar cantidad"
                  className="p-2.5 text-[#171614] hover:bg-[#EFECE6] rounded-r-md transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="px-5 py-2.5 text-sm font-medium bg-[#1F3A2E] text-[#F7F6F3] rounded-md hover:bg-[#162920] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3A2E]"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Añadido</span>
                  </>
                ) : (
                  <span>Añadir a mi selección</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
