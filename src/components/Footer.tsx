export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-16 pb-8 border-t border-white/5 relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/5">
          
          {/* Brand Info (4 cols) */}
          <div className="md:col-span-4 space-y-4 text-left">
            <a href="#inicio" className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                La Barra <span className="text-secondary">Criolla</span>
              </span>
              <span className="text-[10px] text-gray-400 tracking-[0.2em] uppercase font-sans -mt-1">
                Gastronomía & Fusión
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              Reviviendo el sabor tradicional de la comida criolla con un giro moderno y contemporáneo. Cocinamos con pasión e insumos frescos todos los días.
            </p>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="md:col-span-2 text-left space-y-4">
            <h4 className="font-semibold text-sm text-white uppercase tracking-wider">Enlaces</h4>
            <ul className="space-y-2 text-sm text-gray-400 font-light">
              <li>
                <a href="#inicio" className="hover:text-secondary transition-colors duration-200">Inicio</a>
              </li>
              <li>
                <a href="#nosotros" className="hover:text-secondary transition-colors duration-200">Nosotros</a>
              </li>
              <li>
                <a href="#menu-ejecutivo" className="hover:text-secondary transition-colors duration-200">Menú Ejecutivo</a>
              </li>
              <li>
                <a href="#carta" className="hover:text-secondary transition-colors duration-200">Platos a la Carta</a>
              </li>
            </ul>
          </div>

          {/* Business Hours (3 cols) */}
          <div className="md:col-span-3 text-left space-y-4">
            <h4 className="font-semibold text-sm text-white uppercase tracking-wider">Horario de Salón</h4>
            <ul className="space-y-2 text-sm text-gray-400 font-light">
              <li className="flex justify-between">
                <span>Lunes - Viernes:</span>
                <span>11:30 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sábados:</span>
                <span>12:00 PM - 9:00 PM</span>
              </li>
              <li className="flex justify-between text-secondary">
                <span>Domingos:</span>
                <span>Cerrado (Catering disponible)</span>
              </li>
            </ul>
          </div>

          {/* Delivery & Contact info (3 cols) */}
          <div className="md:col-span-3 text-left space-y-4">
            <h4 className="font-semibold text-sm text-white uppercase tracking-wider">Contacto & Delivery</h4>
            <ul className="space-y-2 text-sm text-gray-400 font-light">
              <li>Calle Las Camelias 450, San Isidro</li>
              <li>WhatsApp: +51 987 654 321</li>
              <li>Fijo: +51 (01) 456 7890</li>
              <li>pedidos@labarracriolla.pe</li>
            </ul>
          </div>

        </div>

        {/* Social and Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 font-light">
            © {new Date().getFullYear()} La Barra Criolla. Todos los derechos reservados.
          </p>
          
          {/* Simulated Social Icons */}
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-secondary transition-colors duration-200" aria-label="Facebook">
              <span className="text-xs font-semibold uppercase tracking-wider font-sans">Facebook</span>
            </a>
            <a href="#" className="text-gray-400 hover:text-secondary transition-colors duration-200" aria-label="Instagram">
              <span className="text-xs font-semibold uppercase tracking-wider font-sans">Instagram</span>
            </a>
            <a href="#" className="text-gray-400 hover:text-secondary transition-colors duration-200" aria-label="TripAdvisor">
              <span className="text-xs font-semibold uppercase tracking-wider font-sans">TripAdvisor</span>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
