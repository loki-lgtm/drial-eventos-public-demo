import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { X, Calendar, MapPin, Check } from 'lucide-react';
import { mockData } from '../mock';
import { Button } from '../components/ui/button';

const Gallery = () => {
  const location = useLocation();
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedTab, setSelectedTab] = useState('eventos'); // Default para eventos

  // Detecta o parâmetro da URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tipo = params.get('tipo');
    if (tipo === 'eventos' || tipo === 'natalinos') {
      setSelectedTab(tipo);
    }
  }, [location.search]);

  const allImages = [
    ...mockData.gallery.christmas.map(img => ({ ...img, category: 'Natal', tab: 'natalinos' })),
    ...mockData.gallery.events.map(img => ({ ...img, category: 'Eventos', tab: 'eventos' }))
  ];

  const filteredImages = allImages.filter(image => image.tab === selectedTab);

  // Títulos dinâmicos
  const titleMap = {
    eventos: 'Eventos',
    natalinos: 'Projetos Natalinos'
  };

  const descriptionMap = {
    eventos: 'Explore nossa coleção de eventos realizados em diversas cidades',
    natalinos: 'Explore nossa coleção de projetos natalinos realizados em diversas cidades'
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-6">
              <span className="text-[#A2D148]">Galeria de</span> {titleMap[selectedTab]}
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {descriptionMap[selectedTab]}
            </p>
          </div>
        </div>
      </section>

      {/* Contador de Resultados */}
      <section className="py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-300">
              Mostrando <span className="font-semibold text-[#A2D148]">{filteredImages.length}</span> projeto(s)
            </p>
          </div>
        </div>
      </section>

      {/* Grid de Imagens */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className="group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedImage(image)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={image.image}
                    alt={image.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Overlay com informações */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-bold text-lg mb-1 truncate">{image.title}</h3>
                    {image.city && (
                      <div className="flex items-center text-sm opacity-90">
                        <MapPin size={14} className="mr-1" />
                        {image.city}
                      </div>
                    )}
                    {image.date && (
                      <div className="flex items-center text-sm opacity-90 mt-1">
                        <Calendar size={14} className="mr-1" />
                        {image.date}
                      </div>
                    )}
                  </div>

                  {/* Badge da Categoria */}
                  <div className="absolute top-4 left-4 bg-[#A2D148] text-gray-900 px-3 py-1 rounded-full font-semibold text-sm">
                    {image.category}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal de Visualização da Imagem */}
      {selectedImage && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/90 flex items-center justify-center z-[9999] overflow-y-auto" style={{margin: 0, padding: 0}}>
          <div className="relative max-w-5xl w-full mx-4 my-8">
            {/* Botão Fechar */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 bg-white/20 hover:bg-white/30 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors z-10"
            >
              <X size={20} />
            </button>

            {/* Conteúdo do Modal */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
              {/* Imagem - Ajustada para manter proporção */}
              <div className="relative w-full bg-gray-100 dark:bg-gray-800">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-auto max-h-[60vh] object-contain"
                />
              </div>

              {/* Informações */}
              <div className="p-6 space-y-6">
                {/* Título e Badge */}
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                    {selectedImage.title}
                  </h2>
                  <span className="bg-[#A2D148] text-gray-900 px-4 py-2 rounded-full font-semibold text-sm whitespace-nowrap">
                    {selectedImage.category}
                  </span>
                </div>

                {/* Data e Localização */}
                <div className="flex flex-wrap items-center gap-6 text-gray-600 dark:text-gray-300">
                  {selectedImage.date && (
                    <div className="flex items-center">
                      <Calendar size={18} className="mr-2 text-[#A2D148]" />
                      <span className="font-medium">{selectedImage.date}</span>
                    </div>
                  )}
                  {selectedImage.city && (
                    <div className="flex items-center">
                      <MapPin size={18} className="mr-2 text-[#A2D148]" />
                      <span className="font-medium">{selectedImage.city}</span>
                    </div>
                  )}
                </div>

                {/* Descrição */}
                {selectedImage.description && (
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Sobre o Evento
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {selectedImage.description}
                    </p>
                  </div>
                )}

                {/* Características do Evento */}
                {selectedImage.features && selectedImage.features.length > 0 && (
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Características
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {selectedImage.features.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 px-3 py-2 rounded-lg"
                        >
                          <Check size={16} className="text-[#A2D148] flex-shrink-0" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Botão Fechar */}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <Button 
                    variant="outline"
                    className="w-full border-gray-300 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                    onClick={() => setSelectedImage(null)}
                  >
                    Fechar
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
