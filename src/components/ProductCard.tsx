import { Droplets } from 'lucide-react';
import { useState } from 'react';
import { AromaProduct, ProductVariant } from '../data/aromas';
import { BotanicalSpecimenGraphic } from './BotanicalSpecimenGraphic';

interface ProductCardProps {
  product: AromaProduct;
  onSelect: (product: AromaProduct) => void;
  onQuickAdd: (product: AromaProduct, variant: ProductVariant) => void;
}

export function ProductCard({ product, onSelect, onQuickAdd }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const defaultVariant = product.variants[0];
  const minPrice = Math.min(...product.variants.map((v) => v.price));

  const handleQuickAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(product, defaultVariant);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col bg-white rounded-xl border border-[#E6E2D9] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-14px_rgba(23,22,20,0.12)]">
      {/* 4:3 visual container (~68% of card focus) */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative aspect-[4/3] w-full bg-[#EFECE6] overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1F3A2E]"
        aria-label={`Ver detalles de ${product.name}`}
      >
        {product.image && !imgError ? (
          <img
            src={product.image}
            alt={product.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : product.image ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EFECE6] to-[#E4DFD4]">
            <Droplets className="w-7 h-7 text-[#1F3A2E] mb-2" />
            <span className="font-display text-xl text-[#171614]">{product.name}</span>
          </div>
        ) : (
          <BotanicalSpecimenGraphic compact />
        )}
      </button>

      {/* Clean unboxed metadata + title + baseline price */}
      <div className="flex-1 p-5 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#5E5A52] mb-2">
            <span className="truncate">
              {product.category} · {product.family}
            </span>
            <span className="tabular-nums shrink-0">{product.code}</span>
          </div>

          <h3 className="font-display text-2xl font-semibold text-[#171614] leading-snug mb-1.5">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="text-left hover:text-[#1F3A2E] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
            >
              {product.name}
            </button>
          </h3>

          <p className="text-sm text-[#4A463F] leading-relaxed line-clamp-2">
            {product.summary}
          </p>
        </div>

        <div className="pt-3 border-t border-[#EEEAE2] flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold text-[#171614] tabular-nums">
              ${minPrice} USD
            </span>
            <span className="text-xs text-[#5E5A52] tabular-nums">
              · {defaultVariant.volume}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="text-xs font-medium text-[#5E5A52] hover:text-[#171614] underline underline-offset-4 decoration-[#D5CFC4] cursor-pointer whitespace-nowrap"
            >
              Ver notas
            </button>
            <button
              type="button"
              onClick={handleQuickAddClick}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3A2E] ${
                justAdded
                  ? 'bg-[#1F3A2E] text-[#F7F6F3]'
                  : 'bg-[#F3F0EA] text-[#171614] hover:bg-[#1F3A2E] hover:text-[#F7F6F3]'
              }`}
            >
              {justAdded ? 'Añadido' : 'Añadir'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
