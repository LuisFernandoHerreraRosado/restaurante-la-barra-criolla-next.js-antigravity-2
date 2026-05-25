import Image from "next/image";

export default function About() {
  return (
    <section id="nosotros" className="py-20 md:py-28 bg-[#FDFBF7] text-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Image with decoration */}
          <div className="lg:col-span-6 relative flex justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-[480px] h-[360px] sm:h-[420px]">
              
              {/* Outer decorative box */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary pointer-events-none" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-secondary pointer-events-none" />
              
              {/* Main Image */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/restaurant_interior.png"
                  alt="Interior acogedor de La Barra Criolla"
                  fill
                  className="object-cover object-center transform hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Float Experience Badge */}
              <div className="absolute top-8 right-[-24px] bg-dark text-white p-4 rounded-xl shadow-2xl border border-white/5 max-w-[160px] hidden sm:block">
                <span className="block font-serif text-3xl font-bold text-secondary">100%</span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest leading-none font-medium">Experiencia Criolla Auténtica</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 order-1 lg:order-2">
            <div>
              <span className="text-sm font-semibold tracking-widest text-primary uppercase block mb-2">Nuestro Concepto</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark tracking-tight">
                El Encuentro de la Tradición y la Innovación Culinaria
              </h2>
            </div>

            <p className="text-gray-600 leading-relaxed font-light">
              Nacimos con la promesa de revivir el sabor tradicional de la cocina criolla, pero con la mirada puesta en el futuro. En <strong className="text-dark font-medium">La Barra Criolla</strong>, cada plato es un homenaje a las recetas de casa, enriquecidas con técnicas culinarias modernas y una selección de ingredientes que llegan frescos a nuestra cocina cada mañana.
            </p>

            <p className="text-gray-600 leading-relaxed font-light">
              Nos apasiona ofrecer una doble experiencia: un servicio rápido, puntual y en empaques herméticos para que comas increíble en la oficina sin perder tiempo, y un ambiente cálido e íntimo en nuestro salón para que disfrutes de una comida a la carta sin prisas.
            </p>

            {/* Icon Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2.5 rounded-lg text-primary flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-dark">Calidad Garantizada</h4>
                  <p className="text-xs text-gray-500 mt-1">Insumos seleccionados el mismo día en mercados locales.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-forest/10 p-2.5 rounded-lg text-forest flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-dark">Delivery de Oficina Express</h4>
                  <p className="text-xs text-gray-500 mt-1">Empaques biodegradables diseñados para mantener el calor.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
