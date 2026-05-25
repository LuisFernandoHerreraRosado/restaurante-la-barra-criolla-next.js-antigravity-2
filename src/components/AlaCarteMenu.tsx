import Image from "next/image";

type Dish = {
  id: string;
  name: string;
  price: string;
  description: string;
  tag?: string;
  isPopular?: boolean;
};

const DISHES: Dish[] = [
  {
    id: "lomo-saltado",
    name: "Lomo Saltado a la Antigua",
    price: "$18.90",
    description: "Jugosos cortes de lomo fino salteados al wok con cebolla, tomates, ají amarillo, cebollín y un toque de pisco. Acompañado de papas nativas fritas y arroz con choclo.",
    tag: "Recomendado",
    isPopular: true,
  },
  {
    id: "aji-gallina",
    name: "Ají de Gallina Cremoso",
    price: "$14.50",
    description: "Pechuga de pollo deshilachada cocinada lentamente en una sedosa crema de ají amarillo, leche evaporada, queso fresco y pecanas. Servido con papas amarillas cocidas, huevo y aceitunas botija.",
  },
  {
    id: "seco-res",
    name: "Seco de Res al Culantro con Tacu Tacu",
    price: "$19.50",
    description: "Asado de tira tierno cocido a fuego lento en una reducción aromática de culantro, chicha de jora y cerveza. Acompañado de una masa crujiente de frijol y arroz dorada al sartén.",
    tag: "Clásico Criollo",
  },
  {
    id: "arroz-mariscos",
    name: "Arroz con Mariscos Fusión",
    price: "$17.50",
    description: "Arroz meloso sazonado con un aderezo criollo de ají panca y crema de mariscos, salteado al wok con langostinos, calamares y conchas. Coronado con sarsa criolla fresca.",
  },
  {
    id: "causa-pulpo",
    name: "Causa de Pulpo al Olivo",
    price: "$15.50",
    description: "Suave masa de papa amarilla prensada con ají amarillo y limón, rellena de palta y pulpa de cangrejo. Coronada con pulpo tierno grillado y un sedoso alioli de aceitunas negras botija.",
    tag: "Fusión Fría",
  },
];

export default function AlaCarteMenu() {
  return (
    <section id="carta" className="py-20 md:py-28 bg-dark text-white relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 -ml-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl text-left">
            <span className="text-sm font-semibold tracking-widest text-secondary uppercase">Platos a la Carta</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-2 text-white">
              Nuestras Especialidades de la Casa
            </h2>
            <p className="text-gray-400 mt-4 font-light leading-relaxed">
              Descubre nuestra selección de platos a la carta inspirados en la riqueza gastronómica tradicional peruana y enriquecidos con toques culinarios de vanguardia.
            </p>
          </div>
          <div className="flex gap-4">
            <a
              href="https://wa.me/51987654321?text=Hola,%20me%20gustaría%20hacer%20una%20reserva%20en%20La%20Barra%20Criolla."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 justify-center px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#25D366] hover:bg-[#20ba5a] shadow-lg shadow-green-500/20 hover:shadow-green-500/30 transition-all duration-300 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Reservar Mesa
            </a>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Highlight Featured Dish Ceviche (5 cols) */}
          <div className="lg:col-span-5 bg-white/5 rounded-3xl p-6 border border-white/10 shadow-2xl relative overflow-hidden flex flex-col justify-between">
            <div className="relative w-full h-[280px] sm:h-[320px] rounded-2xl overflow-hidden mb-6">
              <Image
                src="/images/ala_carte.png"
                alt="Ceviche Clásico Fusión La Barra Criolla"
                fill
                className="object-cover object-center transform hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-4 left-4 bg-secondary text-dark text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                Plato Insignia
              </span>
            </div>
            
            <div className="text-left space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="font-serif text-2xl font-bold text-white">Ceviche Fusión Criolla</h3>
                <span className="text-xl font-bold text-secondary">$16.50</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed font-light">
                Frescos cubos de pescado del día curados al instante con limón de Chulucanas, sazonados con ají limo y cilantro. Servidos sobre una cama de cebolla morada crujiente, acompañados de camote glaseado, choclo desgranado y maíz canchita tostado. Un balance perfecto entre acidez, picor y frescura.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="bg-white/5 border border-white/10 text-gray-400 text-xs px-2.5 py-1 rounded-full font-light">Libre de Gluten</span>
                <span className="bg-white/5 border border-white/10 text-gray-400 text-xs px-2.5 py-1 rounded-full font-light">Picante Moderado</span>
                <span className="bg-white/5 border border-white/10 text-gray-400 text-xs px-2.5 py-1 rounded-full font-light">Insumo del Día</span>
              </div>
            </div>
          </div>

          {/* Right Column: Other dishes grid (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
              {DISHES.map((dish) => (
                <div
                  key={dish.id}
                  className="bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 rounded-2xl p-6 transition-all duration-300 flex flex-col sm:flex-row gap-4 items-start text-left shadow-lg"
                >
                  <div className="flex-grow space-y-2">
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                        {dish.name}
                        {dish.tag && (
                          <span className="bg-primary/20 text-secondary border border-primary/30 text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full inline-block font-sans">
                            {dish.tag}
                          </span>
                        )}
                      </h4>
                      <span className="font-bold text-lg text-secondary flex-shrink-0">{dish.price}</span>
                    </div>
                    <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
