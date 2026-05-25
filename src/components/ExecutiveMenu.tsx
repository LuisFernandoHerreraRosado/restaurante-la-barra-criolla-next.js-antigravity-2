"use client";

import { useState } from "react";
import Image from "next/image";

type MenuItem = {
  entradas: string[];
  principales: string[];
  bebidas: string[];
};

type WeeklyMenu = {
  [key: string]: MenuItem;
};

const MENU_SEMANAL: WeeklyMenu = {
  Lunes: {
    entradas: ["Papa a la Huancaína", "Sopa Criolla de Res"],
    principales: [
      "Lomo Saltado Criollo (Cortes de res saltados, cebolla, tomate, papas fritas y arroz)",
      "Seco de Pollo a la Norteña (Pollo guisado en salsa de culantro con frijoles y arroz)",
    ],
    bebidas: ["Chicha Morada Natural", "Limonada Clásica"],
  },
  Martes: {
    entradas: ["Causa Rellena de Pollo", "Sopa de Sémola con Verduras"],
    principales: [
      "Ají de Gallina (Pollo deshilachado en crema de ají amarillo, pecanas, queso y arroz)",
      "Pescado a la Plancha en Salsa de Mariscos (Con puré de papas y arroz)",
    ],
    bebidas: ["Refresco de Maracuyá", "Infusión Fría de Frutos Rojos"],
  },
  Miércoles: {
    entradas: ["Ceviche de Pescado Clásico (+$2.00)", "Crema de Zapallo Macre"],
    principales: [
      "Arroz con Pollo Criollo (Arroz con culantro, pollo dorado, salsa criolla y papa a la huancaína)",
      "Tallarines Verdes con Sábana de Lomo (Spaghetti en salsa de albahaca y espinaca con filete de res)",
    ],
    bebidas: ["Emoliente Frutado Helado", "Té Verde con Limón"],
  },
  Jueves: {
    entradas: ["Tequeños Rellenos de Queso con Guacamole", "Sopa Minestrone Criollo"],
    principales: [
      "Estofado de Res al Vino (Guiso de carne con zanahorias, alverjas, papas y arroz blanco)",
      "Pechuga de Pollo a la Parrilla (Con ensalada fresca gourmet y papas doradas)",
    ],
    bebidas: ["Chicha de Piña", "Limonada Imperial"],
  },
  Viernes: {
    entradas: ["Choritos a la Chalaca", "Caldo de Gallina Concentrado"],
    principales: [
      "Arroz con Mariscos Fusión (Arroz sazonado con ají panca, mariscos frescos y salsa criolla)",
      "Tacu Tacu de Frijol Negro con Lomo al Jugo (Masa de frijol y arroz dorada con lomo saltado encima)",
    ],
    bebidas: ["Chicha Morada Especial", "Limonada de Hierbaluisa"],
  },
};

export default function ExecutiveMenu() {
  const [activeDay, setActiveDay] = useState<string>("Lunes");
  const currentMenu = MENU_SEMANAL[activeDay];

  return (
    <section id="menu-ejecutivo" className="py-20 md:py-28 bg-[#F4F7F3] text-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-widest text-primary uppercase">Menu del Día</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark mt-2">
            Almuerzos Ejecutivos para la Oficina
          </h2>
          <p className="text-gray-600 mt-4 font-light">
            Diseñamos un menú nutritivo, fresco y balanceado que rota diariamente. Servido en empaques herméticos biodegradables ideales para comer en tu escritorio. Disponible de Lunes a Viernes de 11:30 AM a 3:30 PM.
          </p>
          <div className="mt-6 inline-block bg-primary/10 text-primary font-semibold px-4 py-2 rounded-full text-sm">
            Menú Completo: Entrada + Segundo + Bebida por solo <span className="text-lg font-bold">$9.90</span>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Menu Select & Content (8 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100">
            
            {/* Day Selector Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-gray-100 pb-4 mb-6">
              {Object.keys(MENU_SEMANAL).map((day) => (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    activeDay === day
                      ? "bg-primary text-white shadow-md shadow-primary/20"
                      : "bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-dark"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>

            {/* Menu Content Display */}
            <div className="space-y-6 flex-grow">
              
              {/* Entradas */}
              <div>
                <h4 className="text-xs uppercase tracking-widest font-semibold text-primary mb-3">1. Entradas (Elige una)</h4>
                <ul className="space-y-2">
                  {currentMenu.entradas.map((entrada, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 bg-secondary rounded-full flex-shrink-0" />
                      <span className="text-gray-700 font-medium text-sm sm:text-base">{entrada}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Platos Fuertes */}
              <div>
                <h4 className="text-xs uppercase tracking-widest font-semibold text-primary mb-3">2. Plato Fuerte (Elige uno)</h4>
                <ul className="space-y-4">
                  {currentMenu.principales.map((principal, idx) => {
                    const [title, desc] = principal.split(" (");
                    return (
                      <li key={idx} className="flex items-start gap-3 bg-[#FDFBF7] p-4 rounded-xl border border-gray-100/50">
                        <span className="w-2 h-2 bg-secondary rounded-full flex-shrink-0 mt-2" />
                        <div>
                          <span className="block font-bold text-dark text-sm sm:text-base">{title}</span>
                          {desc && <span className="block text-xs text-gray-500 mt-1 leading-normal font-light">{desc.replace(")", "")}</span>}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Bebidas */}
              <div>
                <h4 className="text-xs uppercase tracking-widest font-semibold text-primary mb-3">3. Bebida Acompañante (Elige una)</h4>
                <ul className="space-y-2">
                  {currentMenu.bebidas.map((bebida, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 bg-secondary rounded-full flex-shrink-0" />
                      <span className="text-gray-700 font-medium text-sm sm:text-base">{bebida}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Delivery CTA block */}
            <div className="border-t border-gray-100 pt-6 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-left">
                <div className="bg-forest/10 p-2 rounded-full text-forest">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <span className="block text-xs text-gray-500 font-light">Delivery garantizado en</span>
                  <span className="font-semibold text-sm text-dark">Menos de 30 minutos a oficinas</span>
                </div>
              </div>
              <a
                href={`https://wa.me/51987654321?text=Hola,%20me%20gustaría%20ordenar%20el%20menú%20ejecutivo%20del%20día%20${activeDay}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center gap-2 justify-center px-6 py-3 border border-transparent text-sm font-semibold rounded-full text-white bg-[#25D366] hover:bg-[#20ba5a] shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Pedir Menú de {activeDay}
              </a>
            </div>

          </div>

          {/* Menu Feature Image Column (5 cols) */}
          <div className="lg:col-span-5 relative min-h-[300px] rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
            <Image
              src="/images/executive_lunch.png"
              alt="Almuerzo Ejecutivo La Barra Criolla"
              fill
              className="object-cover object-center"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent" />
            
            {/* Promo card on image */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl border border-gray-100 shadow-xl">
              <span className="bg-forest text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full inline-block mb-2">
                Suscripción Mensual
              </span>
              <h4 className="font-bold text-dark text-base">¿Almuerzas en la oficina a diario?</h4>
              <p className="text-xs text-gray-500 mt-1 leading-normal font-light">
                Ahorra hasta 15% y asegura tu almuerzo de lunes a viernes con nuestros planes corporativos semanales y mensuales.
              </p>
              <a
                href="https://wa.me/51987654321?text=Hola,%20quisiera%20información%20sobre%20los%20planes%20corporativos%20y%20suscripciones%20de%20La%20Barra%20Criolla."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-center w-full bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold py-2.5 rounded-lg transition-colors duration-200 cursor-pointer"
              >
                Consultar Planes vía WhatsApp
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
