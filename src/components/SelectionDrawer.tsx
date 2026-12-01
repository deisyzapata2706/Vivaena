import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { AromaProduct, ProductVariant } from '../data/aromas';

export interface SelectionItem {
  product: AromaProduct;
  variant: ProductVariant;
  quantity: number;
}

interface SelectionDrawerProps {
  isOpen: boolean;
  items: SelectionItem[];
  onClose: () => void;
  onUpdateQuantity: (variantId: string, delta: number) => void;
  onRemoveItem: (variantId: string) => void;
  onClearSelection: () => void;
}

export function SelectionDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearSelection,
}: SelectionDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [orderType, setOrderType] = useState<'Personal' | 'Boutique / Hotel'>('Personal');
  const [confirmedOrderCode, setConfirmedOrderCode] = useState<string | null>(null);
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, entry) => sum + entry.variant.price * entry.quantity,
    0
  );
  const freeShippingThreshold = 120;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleConfirmRequest = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim() || items.length === 0) return;

    const code = `CB-${Math.floor(2040 + Math.random() * 890)}`;
    setConfirmedOrderCode(code);
    setConfirmedTotal(subtotal);
    onClearSelection();
  };

  const handleResetReceipt = () => {
    setConfirmedOrderCode(null);
    setCustomerName('');
    setCustomerEmail('');
    setCustomerCity('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#171614]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Mi selección de aromas"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#F7F6F3] border-l border-[#DFDBD2] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#E3DFD7] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#171614]">
              Mi Selección
            </h2>
            <p className="text-xs text-[#5E5A52]">
              Pedido directo o solicitud de muestras de estudio
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar selección"
            className="p-2 rounded-md text-[#171614] hover:bg-[#EFECE6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrderCode ? (
            <div className="py-8 space-y-5">
              <div className="flex items-center gap-3 text-[#1F3A2E]">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <span className="text-sm font-semibold">
                  Solicitud {confirmedOrderCode} Confirmada
                </span>
              </div>
              <p className="text-sm text-[#4A463F] leading-relaxed">
                Hemos registrado tu selección a nombre de{' '}
                <strong className="text-[#171614]">{customerName}</strong> ({orderType}).
                Enviaremos el detalle de preparación y enlace de pago a{' '}
                <strong className="text-[#171614]">{customerEmail}</strong>.
              </p>

              <div className="p-4 bg-white rounded-lg border border-[#E3DFD7] space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#5E5A52]">Referencia</span>
                  <span className="font-medium text-[#171614] tabular-nums">
                    {confirmedOrderCode}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5E5A52]">Total estimado</span>
                  <span className="font-semibold text-[#171614] tabular-nums">
                    ${confirmedTotal} USD
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5E5A52]">Estado</span>
                  <span className="text-[#1F3A2E] font-medium">
                    En preparación de lote
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetReceipt}
                className="w-full py-2.5 text-sm font-medium bg-[#1F3A2E] text-[#F7F6F3] rounded-md hover:bg-[#162920] transition-colors cursor-pointer"
              >
                Volver al catálogo
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-2xl text-[#171614] mb-2">
                Tu selección está vacía
              </p>
              <p className="text-sm text-[#5E5A52] mb-6">
                Explora la colección para añadir aceites esenciales, brumas, difusores o
                sets de cata.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium bg-[#1F3A2E] text-[#F7F6F3] rounded-md hover:bg-[#162920] transition-colors cursor-pointer"
              >
                Explorar aromas
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Shipping notice */}
              <div className="px-4 py-3 bg-[#EFECE6] rounded-lg text-xs text-[#4A463F] flex justify-between items-center gap-3">
                <span>
                  {remainingForFreeShipping === 0
                    ? 'Envío asegurado sin coste incluido en tu pedido'
                    : `Te faltan $${remainingForFreeShipping} USD para envío sin coste`}
                </span>
                <span className="tabular-nums font-medium text-[#171614] shrink-0">
                  {Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100))}%
                </span>
              </div>

              {/* Itemized list */}
              <div className="divide-y divide-[#E3DFD7]">
                {items.map((entry) => (
                  <div key={entry.variant.id} className="py-4 flex gap-4 justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#171614] truncate">
                        {entry.product.name}
                      </div>
                      <div className="text-xs text-[#5E5A52] mt-0.5">
                        {entry.variant.label} · Ref. {entry.variant.sku}
                      </div>

                      <div className="flex items-center gap-3 mt-3">
                        <div className="inline-flex items-center border border-[#DFDBD2] bg-white rounded-md">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(entry.variant.id, -1)}
                            aria-label="Reducir cantidad"
                            className="p-1.5 text-[#171614] hover:bg-[#EFECE6] rounded-l-md cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(entry.variant.id, 1)}
                            aria-label="Aumentar cantidad"
                            className="p-1.5 text-[#171614] hover:bg-[#EFECE6] rounded-r-md cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(entry.variant.id)}
                          aria-label={`Quitar ${entry.product.name}`}
                          className="text-xs text-[#5E5A52] hover:text-[#171614] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Quitar</span>
                        </button>
                      </div>
                    </div>

                    <div className="text-sm font-semibold text-[#171614] tabular-nums shrink-0">
                      ${entry.variant.price * entry.quantity} USD
                    </div>
                  </div>
                ))}
              </div>

              {/* Simple customer confirmation form */}
              <form
                id="checkout-request-form"
                onSubmit={handleConfirmRequest}
                className="pt-5 border-t border-[#E3DFD7] space-y-3"
              >
                <div className="text-xs font-medium text-[#5E5A52]">
                  Datos para confirmar pedido o proforma
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {(['Personal', 'Boutique / Hotel'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setOrderType(type)}
                      className={`py-2 px-3 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                        orderType === type
                          ? 'border-[#1F3A2E] bg-[#1F3A2E] text-[#F7F6F3]'
                          : 'border-[#DFDBD2] bg-white text-[#171614]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nombre completo o razón social"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#DFDBD2] rounded-md text-[#171614] placeholder:text-[#847E73] focus:outline-none focus:border-[#1F3A2E]"
                />
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="Correo electrónico"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#DFDBD2] rounded-md text-[#171614] placeholder:text-[#847E73] focus:outline-none focus:border-[#1F3A2E]"
                />
                <input
                  type="text"
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  placeholder="Ciudad y dirección de envío"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#DFDBD2] rounded-md text-[#171614] placeholder:text-[#847E73] focus:outline-none focus:border-[#1F3A2E]"
                />
              </form>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {!confirmedOrderCode && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E3DFD7] bg-white space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-[#5E5A52]">Subtotal estimado</span>
              <span className="text-xl font-semibold text-[#171614] tabular-nums">
                ${subtotal} USD
              </span>
            </div>
            <button
              type="submit"
              form="checkout-request-form"
              className="w-full py-3 text-sm font-medium bg-[#1F3A2E] text-[#F7F6F3] rounded-md hover:bg-[#162920] transition-colors cursor-pointer"
            >
              Confirmar solicitud de pedido
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
