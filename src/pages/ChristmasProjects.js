import React, { useState } from 'react';
import { MapPin, Calendar, Users, Star } from 'lucide-react';
import { mockData } from '../mock';
import { Button } from '../components/ui/button';

const ChristmasProjects = () => {
  const [selectedCity, setSelectedCity] = useState('Todas');
  const [selectedProject, setSelectedProject] = useState(null);

  const cities = ['Todas', ...mockData.cities];
  const filteredProjects = selectedCity === 'Todas' 
    ? mockData.christmasProjects 
    : mockData.christmasProjects.filter(project => project.city === selectedCity);

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Projetos <span className="text-[#A2D148]">Natalinos</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Transformamos cidades em cenários mágicos durante o período natalino com decorações espetaculares
          </p>
        </div>
      </section>

      {/* Filtros */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Filtrar por Cidade
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {cities.map((city) => (
                <Button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  variant={selectedCity === city ? "default" : "outline"}
                  className={`rounded-full ${
                    selectedCity === city
                      ? 'bg-[#A2D148] text-gray-900 hover:bg-[#8BC34A]'
                      : 'border-gray-300 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {city}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-[#A2D148] text-gray-900 px-3 py-1 rounded-full font-semibold text-sm flex items-center">
                    <MapPin size={14} className="mr-1" />
                    {project.city}
                  </div>
                  <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm flex items-center">
                    <Calendar size={14} className="mr-1" />
                    {project.year}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.services.slice(0, 3).map((service, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm"
                      >
                        {service}
                      </span>
                    ))}
                    {project.services.length > 3 && (
                      <span className="bg-[#A2D148]/20 text-[#A2D148] px-3 py-1 rounded-full text-sm font-semibold">
                        +{project.services.length - 3}
                      </span>
                    )}
                  </div>
                  <Button 
                    className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100"
                  >
                    Ver Detalhes
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <div className="bg-gray-100 dark:bg-gray-800 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <MapPin className="text-gray-400" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Nenhum projeto encontrado
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Não encontramos projetos para a cidade selecionada.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-[#FAFAFF] dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Nossos <span className="text-[#A2D148]">Serviços Natalinos</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Oferecemos uma gama completa de serviços para tornar seu projeto natalino inesquecível
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockData.services.christmas.map((service, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 group text-center"
              >
                <div className="bg-[#A2D148]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#A2D148]/20 transition-colors">
                  <Star className="text-[#A2D148]" size={24} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {service}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Serviço completo com qualidade garantida
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal de Detalhes do Projeto */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-64 md:h-80 object-cover"
              />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/90 transition-colors"
              >
                ×
              </button>
              <div className="absolute bottom-4 left-4 bg-[#A2D148] text-gray-900 px-4 py-2 rounded-full font-semibold flex items-center">
                <MapPin size={16} className="mr-2" />
                {selectedProject.city}
              </div>
            </div>
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {selectedProject.title}
                </h2>
                <span className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-full flex items-center">
                  <Calendar size={16} className="mr-2" />
                  {selectedProject.year}
                </span>
              </div>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                {selectedProject.description}
              </p>
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Serviços Incluídos
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {selectedProject.services.map((service, index) => (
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
                  onClick={() => setSelectedProject(null)}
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

export default ChristmasProjects;