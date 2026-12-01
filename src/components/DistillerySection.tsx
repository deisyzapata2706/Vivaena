import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AROMA_PRODUCTS, AromaProduct } from '../data/aromas';

interface DistillerySectionProps {
  onSelectProduct: (product: AromaProduct) => void;
}

type SpaceOption = 'Hogar' | 'Estudio' | 'Descanso' | 'Recepción';
type CharacterOption = 'fresco' | 'herbal' | 'calido';

export function DistillerySection({ onSelectProduct }: DistillerySectionProps) {
  const [selectedSpace, setSelectedSpace] = useState<SpaceOption>('Hogar');
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterOption>('calido');

  const craftSteps = [
    {
      index: '01.',
      title: 'Cosecha de temporada y origen trazable',
      detail:
        'Trabajamos directamente con recolectores y cooperativas agrícolas. Cada partida llega al taller con certificado de cosecha, altitud y humedad óptima.',
    },
    {
      index: '02.',
      title: 'Destilación lenta en alambique de cobre',
      detail:
        'Extraemos los aceites esenciales mediante arrastre de vapor a baja presión para proteger los terpenos volátiles y el carácter fiel de la planta viva.',
    },
    {
      index: '03.',
      title: 'Maceración y reposo en vidrio ámbar',
      detail:
        'Las fórmulas reposan entre 30 y 45 días en oscuridad controlada antes de ser envasadas manualmente en lotes pequeños numerados.',
    },
  ];

  const recommendations = useMemo(() => {
    const scored = AROMA_PRODUCTS.map((product) => {
      let score = 0;
      if (product.moodTags.includes(selectedSpace)) score += 2;
      if (product.characterTag === selectedCharacter) score += 3;
      return { product, score };
    });
    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .map((entry) => entry.product);
  }, [selectedSpace, selectedCharacter]);

  const spaceOptions: SpaceOption[] = ['Hogar', 'Estudio', 'Descanso', 'Recepción'];
  const characterOptions: { id: CharacterOption; label: string }[] = [
    { id: 'fresco', label: 'Fresco y cítrico' },
    { id: 'herbal', label: 'Herbal y limpio' },
    { id: 'calido', label: 'Cálido y amaderado' },
  ];

  return (
    <section
      id="destileria"
      className="border-y border-[#E3DFD7] bg-[#EFECE6]/55 py-14 lg:py-20 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left: Craftsmanship process */}
        <div className="lg:col-span-6">
          <p className="text-xs tracking-wide text-[#5E5A52] mb-2">
            Oficio de Destilería
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171614] tracking-tight text-balance mb-8">
            Cómo formulamos cada esencia
          </h2>

          <div className="divide-y divide-[#DDD7CB] border-y border-[#DDD7CB]">
            {craftSteps.map((step) => (
              <div key={step.index} className="py-5 flex gap-4 sm:gap-6">
                <span className="font-display text-xl font-semibold text-[#1F3A2E] tabular-nums shrink-0">
                  {step.index}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#171614] mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4A463F]">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Interactive Olfactory Advisor (#familias) */}
        <div
          id="familias"
          className="lg:col-span-6 bg-white rounded-xl border border-[#E3DFD7] p-6 sm:p-8 flex flex-col justify-between scroll-mt-20"
        >
          <div>
            <p className="text-xs tracking-wide text-[#5E5A52] mb-2">
              Guía de Familias Olfativas
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#171614] mb-2">
              Encuentra el aroma para tu espacio
            </h3>
            <p className="text-sm text-[#4A463F] mb-6">
              Selecciona la estancia y el perfil aromático deseado para consultar nuestras
              fórmulas sugeridas.
            </p>

            {/* Step 1: Space */}
            <div className="mb-5">
              <div className="text-xs font-medium text-[#5E5A52] mb-2">
                01. Espacio principal
              </div>
              <div className="flex flex-wrap gap-2">
                {spaceOptions.map((space) => {
                  const active = selectedSpace === space;
                  return (
                    <button
                      key={space}
                      type="button"
                      onClick={() => setSelectedSpace(space)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#1F3A2E] text-[#F7F6F3]'
                          : 'bg-[#F3F0EA] text-[#171614] hover:bg-[#E7E2D8]'
                      }`}
                    >
                      {space}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Olfactory Character */}
            <div className="mb-7">
              <div className="text-xs font-medium text-[#5E5A52] mb-2">
                02. Carácter olfativo
              </div>
              <div className="flex flex-wrap gap-2">
                {characterOptions.map((char) => {
                  const active = selectedCharacter === char.id;
                  return (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => setSelectedCharacter(char.id)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#1F3A2E] text-[#F7F6F3]'
                          : 'bg-[#F3F0EA] text-[#171614] hover:bg-[#E7E2D8]'
                      }`}
                    >
                      {char.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Matching recommendations */}
          <div className="pt-5 border-t border-[#E3DFD7]">
            <div className="text-xs font-medium text-[#5E5A52] mb-3">
              Fórmulas recomendadas
            </div>
            <div className="divide-y divide-[#EEEAE2]">
              {recommendations.map((product) => (
                <div
                  key={product.id}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#171614] truncate">
                      {product.name}
                    </div>
                    <div className="text-xs text-[#5E5A52] truncate">
                      {product.category} · {product.family} · Desde $
                      {Math.min(...product.variants.map((v) => v.price))} USD
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="px-3 py-1.5 text-xs font-medium text-[#1F3A2E] hover:bg-[#F3F0EA] rounded-md inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    <span>Ver ficha</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
