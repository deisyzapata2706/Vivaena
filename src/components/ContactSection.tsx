import { CheckCircle2 } from 'lucide-react';
import { FormEvent, useState } from 'react';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('Aromatización de espacios');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer id="contacto" className="bg-[#F7F6F3] pt-14 lg:pt-20 pb-10 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#E3DFD7]">
          {/* Left editorial contact info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-wide text-[#5E5A52] mb-2">
                Encargos & Proyectos
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171614] tracking-tight text-balance mb-4">
                Diseñamos aromas a medida para hoteles, tiendas y estudios
              </h2>
              <p className="text-sm leading-relaxed text-[#4A463F] max-w-[44ch] mb-8">
                Ofrecemos venta al por mayor, desarrollo de identidad olfativa exclusiva y
                envíos directos desde nuestra destilería botánica.
              </p>
            </div>

            <div className="space-y-2 text-sm text-[#4A463F]">
              <p>
                <span className="font-medium text-[#171614]">Taller & Botica:</span> Calle
                del Romero 14, Barrio Botánico
              </p>
              <p>
                <span className="font-medium text-[#171614]">Horario de cata:</span> Lunes a
                viernes · 10:00 a 18:30
              </p>
              <p>
                <span className="font-medium text-[#171614]">Correo directo:</span>{' '}
                atelier@casabruma.es
              </p>
            </div>
          </div>

          {/* Right inquiry form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-8 bg-white rounded-xl border border-[#E3DFD7] space-y-4">
                <div className="flex items-center gap-2.5 text-[#1F3A2E]">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="text-sm font-semibold">Consulta recibida</span>
                </div>
                <p className="text-sm text-[#4A463F] leading-relaxed">
                  Gracias, <strong className="text-[#171614]">{name}</strong>. Nuestro equipo
                  de formulación responderá a{' '}
                  <strong className="text-[#171614]">{email}</strong> en menos de 24 horas
                  hábiles con el catálogo técnico de{' '}
                  <strong className="text-[#171614]">{interest}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="px-4 py-2 text-xs font-medium bg-[#EFECE6] text-[#171614] hover:bg-[#E3DFD7] rounded-md transition-colors cursor-pointer"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-6 sm:p-8 bg-white rounded-xl border border-[#E3DFD7] space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#5E5A52] mb-1.5"
                    >
                      Nombre o estudio
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Lucía Mendoza"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F3] border border-[#DFDBD2] rounded-md text-[#171614] placeholder:text-[#847E73] focus:outline-none focus:border-[#1F3A2E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#5E5A52] mb-1.5"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="lucia@estudio.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F3] border border-[#DFDBD2] rounded-md text-[#171614] placeholder:text-[#847E73] focus:outline-none focus:border-[#1F3A2E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-interest"
                    className="block text-xs font-medium text-[#5E5A52] mb-1.5"
                  >
                    Motivo de la consulta
                  </label>
                  <select
                    id="contact-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F3] border border-[#DFDBD2] rounded-md text-[#171614] focus:outline-none focus:border-[#1F3A2E] cursor-pointer"
                  >
                    <option value="Aromatización de espacios">
                      Aromatización de espacios
                    </option>
                    <option value="Catálogo mayorista / Tiendas">
                      Catálogo mayorista / Tiendas
                    </option>
                    <option value="Fórmula botánica a medida">
                      Fórmula botánica a medida
                    </option>
                    <option value="Asesoría de aromas para hogar">
                      Asesoría de aromas para hogar
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#5E5A52] mb-1.5"
                  >
                    Notas del proyecto o esencias de interés
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Cuéntanos sobre el espacio, volumen deseado o notas favoritas..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F6F3] border border-[#DFDBD2] rounded-md text-[#171614] placeholder:text-[#847E73] focus:outline-none focus:border-[#1F3A2E]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between gap-4">
                  <span className="text-xs text-[#5E5A52]">
                    Respuesta directa en menos de 24 h
                  </span>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-sm font-medium bg-[#1F3A2E] text-[#F7F6F3] rounded-md hover:bg-[#162920] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Solicitar asesoría
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Quiet architectural footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5E5A52]">
          <div className="flex items-center gap-3">
            <span className="font-display text-base font-semibold text-[#171614]">
              Casa Bruma
            </span>
            <span>·</span>
            <span>Destilería Botánica & Archivo Olfativo</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#coleccion" className="hover:text-[#171614] transition-colors">
              Colección
            </a>
            <a href="#familias" className="hover:text-[#171614] transition-colors">
              Familias
            </a>
            <a href="#destileria" className="hover:text-[#171614] transition-colors">
              Destilería
            </a>
            <span className="tabular-nums">© 2026 Casa Bruma</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
