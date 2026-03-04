import React, { useState } from 'react';
import { Calendar, Users, Music, Utensils, Shield } from 'lucide-react';
import { mockData } from '../mock';
import { Button } from '../components/ui/button';

const Events = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const categories = ['Todos', 'Corporativo', 'Público', 'Social', 'Festival', 'Entretenimento'];
  const filteredEvents = selectedCategory === 'Todos' 
    ? mockData.events 
    : mockData.events.filter(event => event.category === selectedCategory);

  const eventTypes = [
    {
      title: "Eventos Corporativos",
      description: "Festas de fim de ano, convenções, lançamentos de produtos",
      icon: Users,
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&h=400"
    },
    {
      title: "Festas Públicas",
      description: "Aniversário da cidade, festivais municipais, comemorações",
      icon: Calendar,
      image: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600&h=400"
    },
    {
      title: "Shows e Entretenimento",
      description: "Eventos com artistas nacionais como Alok, sertanejo e outros",
      icon: Music,
      image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=600&h=400"
    },
    {
      title: "Festivais Temáticos",
      description: "Festa da Uva, Festa da Tainha, Festa do Pirão",
      icon: Utensils,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400"
    }
  ];

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            <span className="text-[#A2D148]">Eventos</span> Memoráveis
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Organizamos eventos corporativos, festas públicas, shows e festivais com estrutura completa e qualidade profissional
          </p>
        </div>
      </section>

      {/* Tipos de Eventos */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Tipos de <span className="text-[#A2D148]">Eventos</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Oferecemos soluções completas para diversos tipos de eventos
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {eventTypes.map((type, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={type.image}
                    alt={type.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-[#A2D148] rounded-full w-12 h-12 flex items-center justify-center mb-2">
                      <type.icon className="text-gray-900" size={24} />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {type.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {type.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfólio de Eventos */}
      <section className="py-20 bg-[#FAFAFF] dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Nosso <span className="text-[#A2D148]">Portfólio</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
              Conheça alguns dos eventos que organizamos
            </p>
            
            {/* Filtros */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((category) => (
                <Button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className={`rounded-full ${
                    selectedCategory === category
                      ? 'bg-[#A2D148] text-gray-900 hover:bg-[#8BC34A]'
                      : 'border-gray-300 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
                onClick={() => setSelectedEvent(event)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-[#A2D148] text-gray-900 px-3 py-1 rounded-full font-semibold text-sm">
                    {event.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {event.description}
                  </p>
                  <Button className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100">
                    Ver Detalhes
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços Adicionais */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Serviços <span className="text-[#A2D148]">Complementares</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Oferecemos uma estrutura completa para garantir o sucesso do seu evento
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockData.services.additional.map((service, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 group text-center"
              >
                <div className="bg-[#A2D148]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#A2D148]/20 transition-colors">
                  <Shield className="text-[#A2D148]" size={24} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {service}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Serviço profissional com equipe especializada
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal de Detalhes do Evento */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img
                src={selectedEvent.image}
                alt={selectedEvent.title}
                className="w-full h-64 md:h-80 object-cover"
              />
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/90 transition-colors"
              >
                ×
              </button>
              <div className="absolute bottom-4 left-4 bg-[#A2D148] text-gray-900 px-4 py-2 rounded-full font-semibold">
                {selectedEvent.category}
              </div>
            </div>
            <div className="p-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                {selectedEvent.title}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                {selectedEvent.description}
              </p>
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Serviços Incluídos
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {mockData.services.events.slice(0, 4).map((service, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-[#A2D148] rounded-full"></div>
                      <span className="text-gray-600 dark:text-gray-300">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="flex-1 bg-[#A2D148] text-gray-900 hover:bg-[#8BC34A]"
                  onClick={() => window.location.href = '/contato'}
                >
                  Solicitar Orçamento
                </Button>
                <Button 
                  variant="outline"
                  className="flex-1 border-gray-300 text-gray-700 dark:text-gray-300"
                  onClick={() => setSelectedEvent(null)}
                >
                  Fechar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Events;