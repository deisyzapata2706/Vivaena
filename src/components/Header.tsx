import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  selectionCount: number;
  onOpenSelection: () => void;
}

export function Header({ selectionCount, onOpenSelection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#coleccion', label: 'Colección' },
    { href: '#familias', label: 'Familias' },
    { href: '#destileria', label: 'Destilería' },
    { href: '#contacto', label: 'Contacto' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F7F6F3]/95 backdrop-blur-sm border-b border-[#E3DFD7]">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#"
          className="font-display text-2xl font-semibold tracking-tight text-[#171614] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3A2E] rounded-sm"
        >
          Casa Bruma
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5E5A52]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#171614] hover:underline underline-offset-4 decoration-[#1F3A2E]/60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3A2E] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSelection}
            className="px-4 py-2 text-sm font-medium bg-[#1F3A2E] text-[#F7F6F3] rounded-md hover:bg-[#162920] transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3A2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F3]"
          >
            {selectionCount > 0 ? `Selección (${selectionCount})` : 'Mi Selección'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 text-[#171614] hover:bg-[#EFECE6] rounded-md transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-[#E3DFD7] bg-[#F7F6F3] px-6 py-4 flex flex-col gap-3"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-sm font-medium text-[#171614] hover:text-[#1F3A2E]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
