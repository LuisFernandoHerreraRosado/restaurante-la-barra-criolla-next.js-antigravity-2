import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-dark text-white overflow-hidden"
    >
      {/* Decorative blurred background shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -mr-40 -mt-40 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] -ml-20 -mb-20 pointer-events-none" />

      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary/10 text-secondary border border-primary/20">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              Insumos frescos del día
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white">
              Sabor Criollo Tradicional con un <span className="text-secondary">Giro Moderno</span>
            </h1>

            <p className="text-gray-300 text-lg max-w-xl leading-relaxed font-light">
              En <strong className="text-white font-medium">La Barra Criolla</strong> fusionamos las recetas ancestrales de nuestra gastronomía local con toques contemporáneos. Disfruta de almuerzos ejecutivos balanceados en tu oficina o platos a la carta premium en nuestro acogedor salón.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">
              <a
                href="#menu-ejecutivo"
                className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-semibold rounded-full text-white bg-primary hover:bg-primary-hover shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Ver Menú del Día
              </a>
              <a
                href="https://wa.me/51987654321?text=Hola,%20quisiera%20reservar%20una%20mesa%20en%20La%20Barra%20Criolla."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 justify-center px-8 py-3.5 border border-transparent text-base font-semibold rounded-full text-white bg-[#25D366] hover:bg-[#20ba5a] shadow-lg shadow-green-500/20 hover:shadow-green-500/30 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Reservar Mesa
              </a>
            </div>

            {/* Micro value propositions */}
            <div className="grid grid-cols-3 gap-6 pt-8 w-full border-t border-white/10 max-w-xl">
              <div>
                <span className="block font-serif text-3xl font-bold text-secondary">30 Min</span>
                <span className="text-xs text-gray-400 font-light">Delivery Express a Oficinas</span>
              </div>
              <div>
                <span className="block font-serif text-3xl font-bold text-secondary">100%</span>
                <span className="text-xs text-gray-400 font-light">Ingredientes Locales Frescos</span>
              </div>
              <div>
                <span className="block font-serif text-3xl font-bold text-secondary">5★</span>
                <span className="text-xs text-gray-400 font-light">Sabor Fusión Único</span>
              </div>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] md:w-[450px] md:h-[450px]">
              {/* Geometric elements under image */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-3xl rotate-6 opacity-20 scale-95 animate-pulse" />
              <div className="absolute inset-0 border border-white/10 rounded-3xl -rotate-3 scale-105 pointer-events-none" />

              {/* Main Image */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl">
                <Image
                  src="/images/hero_dish.png"
                  alt="Plato Fusión Gastronómica de La Barra Criolla"
                  fill
                  priority
                  className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Float Badge */}
              <div className="absolute -bottom-4 -left-4 bg-white/95 backdrop-blur-md text-dark p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-gray-100 max-w-[200px]">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <span className="block font-bold text-xs uppercase text-gray-500 tracking-wider">Servicio</span>
                  <span className="font-semibold text-sm text-dark">Calidad en Salón & Delivery</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
