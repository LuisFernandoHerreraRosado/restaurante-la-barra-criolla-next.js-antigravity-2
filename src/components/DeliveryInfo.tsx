import Image from "next/image";

export default function DeliveryInfo() {
  return (
    <section id="delivery" className="py-20 md:py-28 bg-white text-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Delivery details */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8 text-left">
            <div>
              <span className="text-sm font-semibold tracking-widest text-primary uppercase block mb-2">Delivery para Oficinas</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark tracking-tight">
                Almuerzos Calientes, a Tiempo y Listos para Disfrutar
              </h2>
              <p className="text-gray-600 mt-4 font-light leading-relaxed">
                Sabemos que tu tiempo en la oficina es valioso y que deseas comer bien sin complicaciones. Por eso hemos optimizado todo nuestro canal de delivery para brindarte una experiencia impecable.
              </p>
            </div>

            {/* Steps / Pillars */}
            <div className="space-y-6">
              
              {/* Feature 1 */}
              <div className="flex gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary flex-shrink-0 self-start">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-base text-dark">Rutas Optimizadas (Menos de 30 minutos)</h4>
                  <p className="text-sm text-gray-500 mt-1 font-light leading-relaxed">
                    Nuestros motorizados cubren el distrito financiero y áreas aledañas con rutas inteligentes, asegurando que tu pedido llegue caliente y en la ventana horaria elegida.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex gap-4">
                <div className="bg-forest/10 p-3 rounded-full text-forest flex-shrink-0 self-start">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 11m8 4V5" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-base text-dark">Empaques Herméticos & Ecológicos</h4>
                  <p className="text-sm text-gray-500 mt-1 font-light leading-relaxed">
                    Utilizamos envases térmicos herméticos que previenen derrames y conservan la temperatura óptima. Todo en bolsas de papel kraft biodegradables y cubiertos compostables.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex gap-4">
                <div className="bg-secondary/10 p-3 rounded-full text-secondary flex-shrink-0 self-start">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-base text-dark">Suscripciones Corporativas Flexibles</h4>
                  <p className="text-sm text-gray-500 mt-1 font-light leading-relaxed">
                    Simplifica los almuerzos de tu equipo. Crea una cuenta corporativa y gestiona entregas programadas semanales con facturación única mensual y descuentos exclusivos.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Image */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px] h-[360px] sm:h-[450px]">
              {/* Back decoration */}
              <div className="absolute inset-0 bg-[#F4F7F3] rounded-3xl -rotate-6 scale-95" />
              
              {/* Main Image */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/images/delivery_service.png"
                  alt="Servicio de delivery a oficinas de La Barra Criolla"
                  fill
                  className="object-cover object-center transform hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* floating info panel */}
              <div className="absolute -bottom-6 -left-6 bg-dark text-white p-5 rounded-2xl shadow-2xl border border-white/5 max-w-[220px] text-left">
                <p className="text-xs text-gray-400 font-light">¿Quieres agendar un almuerzo de equipo?</p>
                <a
                  href="#reservar"
                  className="text-xs text-secondary hover:text-white font-semibold flex items-center gap-1.5 mt-2 transition-colors duration-200"
                >
                  Contáctanos hoy mismo
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
