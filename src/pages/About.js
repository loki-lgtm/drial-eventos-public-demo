import React from 'react';
import { CheckCircle, Users, Target, Heart } from 'lucide-react';
import { mockData } from '../mock';

const About = () => {
  const values = [
    { icon: CheckCircle, title: "Excelência", description: "Buscamos sempre a perfeição em cada detalhe dos nossos projetos" },
    { icon: Users, title: "Compromisso", description: "Cumprimos prazos e mantemos a qualidade prometida" },
    { icon: Target, title: "Inovação", description: "Utilizamos as mais modernas técnicas e tecnologias" },
    { icon: Heart, title: "Sustentabilidade", description: "Projetos responsáveis com o meio ambiente" }
  ];

  const team = [
    { name: "Equipe Criativa", role: "Design e Criação", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=300&h=300" },
    { name: "Equipe Técnica", role: "Montagem e Instalação", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=300&h=300" },
    { name: "Equipe Comercial", role: "Atendimento ao Cliente", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=300&h=300" }
  ];

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Sobre a <span className="text-[#A2D148]">Drial Eventos</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Uma empresa dedicada a criar experiências únicas através de eventos memoráveis e decorações espetaculares
          </p>
        </div>
      </section>

      {/* Nossa História */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Nossa <span className="text-[#A2D148]">História</span>
              </h2>
              <div className="prose prose-lg text-gray-600 dark:text-gray-300">
                <p className="mb-6">
                  {mockData.about.history}
                </p>
                <p className="mb-6">
                  Desde {mockData.company.founded}, A Drial Eventos é uma empresa do ramo de decoração natalina que oferece serviços de alta qualidade para clientes em todo o país. Com anos de experiência no setor, a empresa é conhecida por sua abordagem profissional e criativa, que a tornou um dos principais nomes na decoração de Natal.
                </p>
                <p>
                  A Drial Eventos possui uma equipe altamente qualificada de designers e decoradores que trabalham em estreita colaboração com os clientes para criar ambientes incríveis e personalizados para as festividades natalinas. 
<p>
Desde a   concepção até a execução, a equipe da Drial Eventos garante que cada detalhe seja cuidadosamente planejado                     para atender aos desejos do cliente e a orçamentos variados. A empresa usa apenas os melhores materiais
disponíveis e trabalha com os mais altos padrões de qualidade em todos os projetos. 
Além disso, a equipe da Drial  Eventos é especializada em instalação de iluminação natalina, árvores, guirlandas, objetos de decoração, entre  outros, de acordo com o perfil de cada cliente.

</p>
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400"
                alt="Nossa História"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-[#A2D148] text-gray-900 px-6 py-4 rounded-2xl font-bold text-2xl shadow-lg">
                {mockData.company.founded}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="py-20 bg-[#FAFAFF] dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Nossos <span className="text-[#A2D148]">Princípios</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Missão */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg text-center">
              <div className="bg-[#A2D148]/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Target className="text-[#A2D148]" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Missão</h3>
              <p className="text-gray-600 dark:text-gray-300">
                {mockData.about.mission}
              </p>
            </div>

            {/* Visão */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg text-center">
              <div className="bg-[#A2D148]/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Users className="text-[#A2D148]" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Visão</h3>
              <p className="text-gray-600 dark:text-gray-300">
                {mockData.about.vision}
              </p>
            </div>

            {/* Valores */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg text-center">
              <div className="bg-[#A2D148]/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Heart className="text-[#A2D148]" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Valores</h3>
              <div className="space-y-2">
                {mockData.about.values.map((value, index) => (
                  <span key={index} className="inline-block bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm mr-2 mb-2">
                    {value}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Nossos <span className="text-[#A2D148]">Diferenciais</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              O que nos torna únicos no mercado de eventos e decorações
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="bg-[#A2D148]/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:bg-[#A2D148]/20 transition-colors">
                  <value.icon className="text-[#A2D148]" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nossa Equipe */}
      <section className="py-20 bg-[#FAFAFF] dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Nossa <span className="text-[#A2D148]">Equipe</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Profissionais dedicados e experientes trabalhando para o sucesso do seu evento
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300 filter grayscale"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{member.name}</h3>
                  <p className="text-[#A2D148] font-semibold">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Quer Conhecer Mais Sobre Nossos Serviços?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Entre em contato conosco 
          </p>
          <a
            href="/contato"
            className="bg-[#A2D148] text-gray-900 px-10 py-5 rounded-full font-bold text-xl hover:bg-[#8BC34A] transform hover:scale-105 transition-all duration-300 inline-block"
          >
            Fale Conosco
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;