import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="inline-block w-4 h-4">
      <path d="M12 15V3" />
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m7 10 5 5 5-5" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function Home() {
  return (
    <>
      <main className="bg-black">

        {/* HERO */}
        <section className="relative min-h-screen bg-black text-white flex flex-col md:flex-row items-center justify-between gap-12 px-6 md:px-16 lg:px-24 py-24 max-w-7xl mx-auto overflow-hidden">
          <div className="absolute inset-0 -z-10 pointer-events-none">
            <img
              src="/assets/bogota-panorama.png"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center opacity-10 grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/60" />
          </div>

          <div className="flex-1 max-w-xl">
            <span className="text-[10px] tracking-[0.35em] uppercase text-neutral-600 font-light mb-6 block">
              Obra literaria · Teoría universal
            </span>
            <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-6 uppercase tracking-widest">
              Reseña de un humano hacia el mundo
            </h1>

            {/* Disciplinas */}
            <div className="mb-8 border-l border-white/10 pl-4">
              <p className="text-[10px] tracking-[0.3em] text-neutral-600 font-light leading-loose">
                —Psicología—Biología—Matemática—
              </p>
              <p className="text-[10px] tracking-[0.3em] text-neutral-600 font-light leading-loose">
                —Teología—Física Cuántica—
              </p>
            </div>

            <p className="flex items-center gap-2 text-xs text-neutral-600 mb-10 font-light tracking-wide">
              <DownloadIcon />
              Versión digital ·{' '}
              <span className="text-white/70 font-normal">Descarga gratuita</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                className="inline-flex items-center gap-2 bg-white hover:bg-neutral-100 text-black font-normal text-[11px] tracking-[0.2em] uppercase px-7 py-3.5 transition-colors"
                href="/assets/resena-de-un-humano-hacia-el-mundo.pdf"
                download
              >
                <DownloadIcon />
                Descargar PDF
              </a>
              <a
                className="inline-flex items-center gap-2 border border-white/15 hover:border-white/40 text-white/50 hover:text-white/90 text-[11px] tracking-[0.2em] uppercase px-7 py-3.5 transition-colors font-light"
                href="#ediciones"
              >
                Edición física
              </a>
            </div>
          </div>

          <aside aria-label="Portada del libro" className="flex-shrink-0 flex flex-col items-center gap-4">
            <div className="w-52 md:w-60 shadow-2xl shadow-black">
              <img
                src="/assets/libro-portada.png"
                alt="Reseña de un humano hacia el mundo — José Gabriel Melo Valbuena, edición tapa dura"
                className="w-full h-auto object-cover"
              />
            </div>
            <p className="text-[10px] text-neutral-700 tracking-[0.25em] uppercase font-light">
              José Gabriel Melo Valbuena
            </p>
          </aside>
        </section>

        {/* SINOPSIS */}
        <section aria-label="Sinopsis" className="bg-black text-white py-28 px-6 md:px-16 lg:px-24 border-t border-white/5">
          <div className="max-w-7xl mx-auto">

            {/* Preguntas */}
            <div className="mb-20">
              <span className="text-[10px] tracking-[0.4em] uppercase text-neutral-700 font-light mb-8 block">
                Realmente
              </span>
              <div className="space-y-2">
                {[
                  '¿Qué es el ser humano?',
                  '¿Para qué existimos?',
                  '¿Qué hay después de la muerte?',
                ].map((q) => (
                  <p key={q} className="font-['Playfair_Display'] text-3xl md:text-4xl lg:text-5xl font-light italic text-white leading-snug">
                    {q}
                  </p>
                ))}
              </div>
            </div>

            {/* Descripción y estructura */}
            <div className="grid md:grid-cols-2 gap-16 items-start border-t border-white/5 pt-16">
              <div>
                <p className="text-neutral-400 text-sm leading-relaxed font-light">
                  Escrito por{' '}
                  <em className="text-white not-italic font-normal">
                    José Gabriel Melo Valbuena
                  </em>
                  , este es un libro teórico pero no técnico, busca que el lector entienda realmente la vida mediante los grandes conceptos descubiertos por la humanidad, explorando la conciencia, los entornos que nos forman y la contradicción misma de nuestra existencia.
                </p>
              </div>

              <div className="space-y-10">
                <div className="grid grid-cols-2 gap-6">
                  <div className="border-l border-white/10 pl-5">
                    <span className="font-['Playfair_Display'] text-base font-normal text-white mb-2 block">
                      A.V.
                    </span>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-600 font-light mb-2 block">
                      Antes del Vacío
                    </span>
                    <p className="text-neutral-600 text-xs leading-relaxed font-light">
                      Más personal, crudo y monologal.
                    </p>
                  </div>
                  <div className="border-l border-white/10 pl-5">
                    <span className="font-['Playfair_Display'] text-base font-normal text-white mb-2 block">
                      D.V.
                    </span>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-600 font-light mb-2 block">
                      Después del Vacío
                    </span>
                    <p className="text-neutral-600 text-xs leading-relaxed font-light">
                      Más estructurado y sistemático.
                    </p>
                  </div>
                </div>

                <p className="text-neutral-500 text-xs leading-relaxed font-light border-t border-white/5 pt-8">
                  A través de una narrativa lineal, el libro explora la conciencia, los entornos que nos forman y la contradicción misma de nuestra existencia, proponiendo un cambio conceptual a través de un sistema universal integrado en D.V.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EDICIONES */}
        <section id="ediciones" aria-labelledby="ediciones-title" className="bg-black text-white py-24 px-6 md:px-16 lg:px-24 border-t border-white/5">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
            <div className="flex gap-4 items-end">
              <img
                src="/assets/libro-portada.png"
                alt="Edición física tapa dura"
                className="w-3/4 h-auto object-cover shadow-2xl shadow-black/90"
              />
              <img
                src="/assets/bogota-panorama.png"
                alt=""
                aria-hidden="true"
                className="w-1/4 h-auto object-cover opacity-20 grayscale"
              />
            </div>

            <div>
              <span className="text-[10px] tracking-[0.35em] uppercase text-neutral-600 font-light mb-4 block">
                Ediciones impresas
              </span>
              <h2 id="ediciones-title" className="font-['Playfair_Display'] text-3xl md:text-4xl font-light mb-10 leading-snug text-white">
                Objeto de lectura,<br />pieza de colección.
              </h2>

              <div className="mb-8 flex flex-wrap items-center gap-3 text-[11px] tracking-wide border border-white/8 px-4 py-3.5">
                <span className="text-neutral-600 font-light">Versión digital:</span>
                <span className="text-white/60 font-light">PDF · Descarga gratuita</span>
                <a
                  href="/assets/resena-de-un-humano-hacia-el-mundo.pdf"
                  download
                  className="ml-auto text-white/30 hover:text-white/60 underline underline-offset-2 transition-colors font-light"
                >
                  Descargar ahora
                </a>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <article className="border border-white/15 p-6">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-600 mb-3 block font-light">
                    Edición Coleccionable
                  </span>
                  <h3 className="font-['Playfair_Display'] text-base font-normal mb-4 leading-snug text-white">
                    Tapa dura · Estampado platino
                  </h3>
                  <p className="text-2xl font-light mb-3 tracking-tight text-white">
                    $135.000{' '}
                    <abbr title="pesos colombianos" className="text-xs font-light text-neutral-600">
                      COP
                    </abbr>
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    Acabado premium con lomo rígido y detalles metálicos. Pensada
                    para conservarse, regalarse y volver a abrirse.
                  </p>
                </article>
                <article className="border border-white/8 p-6">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-700 mb-3 block font-light">
                    Edición Estándar
                  </span>
                  <h3 className="font-['Playfair_Display'] text-base font-normal mb-4 leading-snug text-white">
                    Tapa blanda
                  </h3>
                  <p className="text-2xl font-light mb-3 tracking-tight text-white">
                    $79.000{' '}
                    <abbr title="pesos colombianos" className="text-xs font-light text-neutral-600">
                      COP
                    </abbr>
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    La misma obra en una presentación sobria y directa para la
                    lectura cotidiana.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" aria-labelledby="contact-title" className="bg-black text-white py-24 px-6 md:px-16 lg:px-24 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-lg">
              <span className="text-[10px] tracking-[0.35em] uppercase text-neutral-600 font-light mb-4 block">
                Cómo adquirir tu ejemplar
              </span>
              <h2 id="contact-title" className="font-['Playfair_Display'] text-3xl md:text-4xl font-light mb-3 text-white">
                Comprar edición física
              </h2>
              <p className="text-neutral-500 text-sm font-light mb-1 leading-relaxed">
                Escríbeme para reservar o comprar tu copia impresa del libro.
              </p>
              <p className="text-neutral-700 text-xs font-light mb-10 leading-relaxed tracking-wide">
                Envíos a todo Colombia · Pago contra entrega disponible
              </p>

              <nav className="space-y-3" aria-label="Canales de contacto para comprar el libro">
                <a
                  className="flex items-center gap-4 border border-white/10 hover:border-white/25 hover:bg-white/3 p-4 transition-colors group"
                  href="https://wa.me/573185540064"
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="w-10 h-10 bg-white/10 flex items-center justify-center flex-shrink-0 text-white group-hover:bg-white/15 transition-colors">
                    <WhatsAppIcon />
                  </div>
                  <div>
                    <span className="block text-[10px] tracking-[0.2em] uppercase text-neutral-600 font-light mb-0.5">
                      WhatsApp · Respuesta rápida
                    </span>
                    <span className="block text-sm font-normal text-white/80 tracking-wide">
                      +57 318 554 0064
                    </span>
                  </div>
                  <span className="ml-auto text-[10px] tracking-widest uppercase text-neutral-700 group-hover:text-neutral-500 transition-colors font-light">
                    Escribir →
                  </span>
                </a>

                <a
                  className="flex items-center gap-4 border border-white/8 hover:border-white/20 hover:bg-white/3 p-4 transition-colors group"
                  href="https://www.instagram.com/valbuena_41/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="w-10 h-10 bg-white/8 flex items-center justify-center flex-shrink-0 text-white group-hover:bg-white/12 transition-colors">
                    <InstagramIcon />
                  </div>
                  <div>
                    <span className="block text-[10px] tracking-[0.2em] uppercase text-neutral-600 font-light mb-0.5">
                      Instagram · DM directo
                    </span>
                    <span className="block text-sm font-normal text-white/80 tracking-wide">
                      @valbuena_41
                    </span>
                  </div>
                  <span className="ml-auto text-[10px] tracking-widest uppercase text-neutral-700 group-hover:text-neutral-500 transition-colors font-light">
                    Escribir →
                  </span>
                </a>
              </nav>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black py-8 px-6 text-center border-t border-white/5">
        <p className="text-[10px] tracking-[0.25em] text-neutral-800 uppercase font-light">
          © 2026 José Gabriel Melo Valbuena · Todos los derechos reservados
        </p>
      </footer>

      {/* TIRA FLOTANTE DE CONTACTO */}
      <aside aria-label="Contacto rápido para comprar" className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
        <a
          className="flex items-center gap-3 bg-black hover:bg-neutral-950 text-white text-[11px] tracking-[0.15em] uppercase font-light px-4 py-3 shadow-lg transition-colors border border-white/10 hover:border-white/20"
          href="https://wa.me/573185540064"
          target="_blank"
          rel="noreferrer"
          title="Comprar por WhatsApp"
        >
          <WhatsAppIcon />
          <span className="hidden sm:block">WhatsApp</span>
        </a>
        <a
          className="flex items-center gap-3 bg-black hover:bg-neutral-950 text-white/70 hover:text-white text-[11px] tracking-[0.15em] uppercase font-light px-4 py-3 shadow-lg transition-colors border border-white/6 hover:border-white/15"
          href="https://www.instagram.com/valbuena_41/"
          target="_blank"
          rel="noreferrer"
          title="Comprar por Instagram"
        >
          <InstagramIcon />
          <span className="hidden sm:block">Instagram</span>
        </a>
      </aside>
    </>
  )
}
