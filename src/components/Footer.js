import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin, MessageCircle } from 'lucide-react';
import { mockData } from '../mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Serviços */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 border-b-2 border-gray-300 dark:border-gray-700 pb-2">
              Serviços
            </h3>
            <ul className="space-y-3">
              <li><Link to="/eventos" className="text-gray-600 dark:text-gray-300 hover:text-[#A2D148] transition-colors">Eventos Corporativos</Link></li>
              <li><Link to="/eventos" className="text-gray-600 dark:text-gray-300 hover:text-[#A2D148] transition-colors">Casamentos</Link></li>
              <li><Link to="/eventos" className="text-gray-600 dark:text-gray-300 hover:text-[#A2D148] transition-colors">Aniversários</Link></li>
              <li><Link to="/eventos" className="text-gray-600 dark:text-gray-300 hover:text-[#A2D148] transition-colors">Formaturas</Link></li>
            </ul>
          </div>

          {/* Projetos */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 border-b-2 border-gray-300 dark:border-gray-700 pb-2">
              Projetos
            </h3>
            <ul className="space-y-3">
              <li><Link to="/projetos-natalinos" className="text-gray-600 dark:text-gray-300 hover:text-[#A2D148] transition-colors">Projetos Natalinos</Link></li>
              <li><Link to="/galeria" className="text-gray-600 dark:text-gray-300 hover:text-[#A2D148] transition-colors">Galeria de Eventos</Link></li>
            </ul>
          </div>

          {/* Informações */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 border-b-2 border-gray-300 dark:border-gray-700 pb-2">
              Informações
            </h3>
            <ul className="space-y-3">
              <li><Link to="/sobre" className="text-gray-600 dark:text-gray-300 hover:text-[#A2D148] transition-colors">Política de Privacidade</Link></li>
              <li><Link to="/sobre" className="text-gray-600 dark:text-gray-300 hover:text-[#A2D148] transition-colors">Termos de Uso</Link></li>
              <li><Link to="/contato" className="text-gray-600 dark:text-gray-300 hover:text-[#A2D148] transition-colors">Perguntas Frequentes</Link></li>
            </ul>
          </div>

          {/* Sobre Nós */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 border-b-2 border-gray-300 dark:border-gray-700 pb-2">
              Sobre Nós
            </h3>
            <ul className="space-y-3">
              <li><Link to="/sobre" className="text-gray-600 dark:text-gray-300 hover:text-[#A2D148] transition-colors">Quem Somos</Link></li>
              <li><Link to="/sobre" className="text-gray-600 dark:text-gray-300 hover:text-[#A2D148] transition-colors">Nossa História</Link></li>
              <li><Link to="/sobre" className="text-gray-600 dark:text-gray-300 hover:text-[#A2D148] transition-colors">Valores</Link></li>
            </ul>
          </div>

          {/* Atendimento */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 border-b-2 border-gray-300 dark:border-gray-700 pb-2">
              Atendimento
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                <Phone size={16} />
                <span className="text-sm">{mockData.company.phone1}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                <Phone size={16} />
                <span className="text-sm">{mockData.company.phone2}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                <Mail size={16} />
                <span className="text-sm">{mockData.company.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            
            {/* Copyright */}
            <div className="text-sm text-gray-500 dark:text-gray-400">
              © {currentYear} Drial Eventos | Loki_lgtm
            </div>

            {/* Social Media */}
            <div className="flex items-center space-x-4">
              <a
                href={mockData.socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:scale-110 transition-transform"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={mockData.socialMedia.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:scale-110 transition-transform"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href={mockData.socialMedia.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:scale-110 transition-transform"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={mockData.socialMedia.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:scale-110 transition-transform"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;