export default function BookingForm() {
  return (
    <section id="reservar" className="py-20 md:py-28 bg-[#FDFBF7] text-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Contact Info (5 cols) */}
          <div className="lg:col-span-5 text-left space-y-8">
            <div>
              <span className="text-sm font-semibold tracking-widest text-primary uppercase block mb-2">Contacto & Reservas</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark tracking-tight">
                Estamos a un Mensaje de Distancia
              </h2>
              <p className="text-gray-600 mt-4 font-light leading-relaxed">
                Para garantizar la mayor rapidez y comodidad, gestionamos todas nuestras reservas, pedidos de delivery y consultas de catering de forma directa e instantánea sin formularios complicados.
              </p>
            </div>

            {/* Practical details */}
            <div className="space-y-6 border-t border-gray-100 pt-8">
              
              {/* Location */}
              <div className="flex gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-dark">Nuestra Ubicación</h4>
                  <p className="text-sm text-gray-500 mt-1 font-light">Calle Las Camelias 450, San Isidro, Lima, Perú</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="bg-secondary/10 p-3 rounded-full text-secondary flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-dark">Horario de Atención</h4>
                  <p className="text-sm text-gray-500 mt-1 font-light leading-relaxed">
                    Lunes a Viernes: 11:30 AM - 10:00 PM <br />
                    Sábados: 12:00 PM - 9:00 PM
                  </p>
                </div>
              </div>

              {/* Contact phone */}
              <div className="flex gap-4">
                <div className="bg-forest/10 p-3 rounded-full text-forest flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-dark">Teléfono de Reservas</h4>
                  <p className="text-sm text-gray-500 mt-1 font-light">+51 987 654 321 / +51 (01) 456 7890</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Direct Actions (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Card 1: Reservar en salón */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:shadow-2xl transition-shadow duration-300">
              <div className="space-y-1.5 text-left">
                <span className="bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  Salón
                </span>
                <h3 className="font-serif text-xl font-bold text-dark">Reservar una Mesa</h3>
                <p className="text-gray-500 text-xs sm:text-sm font-light max-w-md leading-relaxed">
                  ¿Almuerzo familiar o reunión especial? Asegura tu mesa en nuestro salón con confirmación inmediata por WhatsApp.
                </p>
              </div>
              <a
                href="https://wa.me/51987654321?text=Hola,%20quisiera%20reservar%20una%20mesa%20en%20La%20Barra%20Criolla"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-semibold rounded-full text-white bg-primary hover:bg-primary-hover shadow-md transition-all duration-300 whitespace-nowrap"
              >
                Reservar por WhatsApp
              </a>
            </div>

            {/* Card 2: Delivery */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:shadow-2xl transition-shadow duration-300">
              <div className="space-y-1.5 text-left">
                <span className="bg-forest/10 text-forest text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  Delivery
                </span>
                <h3 className="font-serif text-xl font-bold text-dark">Pedir Almuerzo Ejecutivo</h3>
                <p className="text-gray-500 text-xs sm:text-sm font-light max-w-md leading-relaxed">
                  Recibe el menú del día caliente en tu oficina en menos de 30 minutos. Haz tu pedido directamente por chat.
                </p>
              </div>
              <a
                href="https://wa.me/51987654321?text=Hola,%20quisiera%20pedir%20el%20menú%20del%20día"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-semibold rounded-full text-white bg-forest hover:bg-[#3d5437] shadow-md transition-all duration-300 whitespace-nowrap"
              >
                Pedir por WhatsApp
              </a>
            </div>

            {/* Card 3: Catering & Empresas */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:shadow-2xl transition-shadow duration-300">
              <div className="space-y-1.5 text-left">
                <span className="bg-secondary/15 text-[#b87c25] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  Eventos
                </span>
                <h3 className="font-serif text-xl font-bold text-dark">Catering y Planes Corporativos</h3>
                <p className="text-gray-500 text-xs sm:text-sm font-light max-w-md leading-relaxed">
                  ¿Interesado en planes de almuerzo semanales para tu equipo o catering corporativo? Escríbenos un correo.
                </p>
              </div>
              <a
                href="mailto:pedidos@labarracriolla.pe?subject=Consulta%20Catering/Planes%20Corporativos"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-gray-200 text-sm font-semibold rounded-full text-dark bg-gray-50 hover:bg-gray-100 transition-all duration-300 whitespace-nowrap"
              >
                Enviar Correo
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

