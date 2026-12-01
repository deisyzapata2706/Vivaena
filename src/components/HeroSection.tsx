import { ArrowDownRight, Droplets } from 'lucide-react';
import { useState } from 'react';
import { HERO_IMAGE } from '../data/aromas';

interface HeroSectionProps {
  onExploreClick: () => void;
}

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const provenanceMetrics = [
    { value: '100% Puro', label: 'Extracción por arrastre de vapor' },
    { value: '18 Botánicos', label: 'Cosecha silvestre de origen único' },
    { value: '0% Sintéticos', label: 'Libre de ftalatos y fijadores' },
    { value: '4 Formatos', label: 'Aceite, bruma, difusor y vela' },
  ];

  return (
    <section className="max-w-[1200px] mx-auto px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left typographic column */}
        <div className="lg:col-span-5 flex flex-col justify-between py-2">
          <div>
            <p className="text-xs tracking-wide text-[#5E5A52] mb-5">
              Destilería Botánica · Lote Estacional
            </p>
            <h1 className="font-display text-[clamp(2.5rem,4.4vw,3.75rem)] leading-[1.04] font-medium tracking-tight text-[#171614] text-balance mb-6">
              Aromas puros destilados de la tierra
            </h1>
            <p className="text-base leading-[1.65] text-[#4A463F] max-w-[46ch] mb-8">
              Formulamos aceites esenciales, brumas ambientales, difusores y velas botánicas en
              pequeños lotes numerados, respetando el ritmo estacional de maderas, resinas y
              cítricos de origen trazable.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onExploreClick}
              className="px-6 py-3 text-sm font-medium bg-[#1F3A2E] text-[#F7F6F3] rounded-md hover:bg-[#162920] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3A2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F3]"
            >
              <span>Explorar colección</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <a
              href="#destileria"
              className="text-sm font-medium text-[#171614] hover:text-[#1F3A2E] underline underline-offset-4 decoration-[#C8C2B6] hover:decoration-[#1F3A2E] transition-colors whitespace-nowrap shrink-0"
            >
              Descubrir el proceso
            </a>
          </div>
        </div>

        {/* Right visual column */}
        <div className="lg:col-span-7">
          <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[340px] lg:min-h-[460px] rounded-xl overflow-hidden bg-[#EFECE6]">
            {!imgError ? (
              <img
                src={HERO_IMAGE}
                alt="Mesa de piedra caliza con frascos ámbar de esencias botánicas, alambique de laboratorio y ramas de eucalipto"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFECE6] to-[#E2DDD2]">
                <Droplets className="w-8 h-8 text-[#1F3A2E] mb-3" />
                <p className="font-display text-2xl text-[#171614]">Atelier Casa Bruma</p>
                <p className="text-sm text-[#5E5A52] mt-1">Destilería Botánica Artesanal</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full-width 4-column craft & provenance strip below split */}
      <div className="mt-10 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-[#E3DFD7] divide-y lg:divide-y-0 lg:divide-x divide-[#E3DFD7]">
        {provenanceMetrics.map((item) => (
          <div key={item.value} className="py-5 px-4 lg:px-6 first:pl-0">
            <div className="font-display text-xl lg:text-2xl font-semibold text-[#171614] tabular-nums">
              {item.value}
            </div>
            <div className="text-xs text-[#5E5A52] mt-1">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
