import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun, ChevronDown } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  const navigation = [
    { name: 'Início', href: '/' },
    { name: 'Sobre Nós', href: '/sobre' },
    { name: 'Eventos', href: '/eventos' },
    { name: 'Projetos Natalinos', href: '/projetos-natalinos' },
    { 
      name: 'Galeria', 
      href: '/galeria',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Eventos', href: '/galeria?tipo=eventos' },
        { name: 'Projetos Natalinos', href: '/galeria?tipo=natalinos' }
      ]
    },
    { name: 'Contato', href: '/contato' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed top-8 left-0 right-0 z-50 px-3">
      <div className="max-w-7xl mx-auto">
        <nav className="bg-gray-900 dark:bg-gray-800 rounded-3xl px-4 py-3 shadow-lg backdrop-blur-sm border border-gray-700">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <img
                src="/images/logo-drial-eventos.png" 
                alt="Drial Eventos" 
                className="h-14"
              />
              <span className="text-white font-semibold text-lg">Drial Eventos</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6">
              {navigation.map((item) => (
                <div 
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.hasDropdown && setIsGalleryOpen(true)}
                  onMouseLeave={() => item.hasDropdown && setIsGalleryOpen(false)}
                >
                  {item.hasDropdown ? (
                    <>
                      <Link
                        to={item.href}
                        className={`text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 flex items-center gap-1 ${
                          isActive(item.href)
                            ? 'bg-white/10 text-white'
                            : 'text-gray-300 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {item.name}
                        <ChevronDown 
                          size={16} 
                          className={`transition-transform duration-200 ${isGalleryOpen ? 'rotate-180' : ''}`}
                        />
                      </Link>
                      
                      {/* Dropdown Menu */}
                      {isGalleryOpen && (
                        <div className="absolute top-full mt-2 left-0 bg-gray-900 dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-700 overflow-hidden min-w-[200px] dropdown-animation">
                          {item.dropdownItems.map((dropItem) => (
                            <Link
                              key={dropItem.name}
                              to={dropItem.href}
                              className="block px-4 py-3 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                            >
                              {dropItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.href}
                      className={`text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 ${
                        isActive(item.href)
                          ? 'bg-white/10 text-white'
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Alternar tema"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>

            {/* Mobile menu button and theme toggle */}
            <div className="lg:hidden flex items-center space-x-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Alternar tema"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4 pt-4 border-t border-gray-700">
              <div className="space-y-2">
                {navigation.map((item) => (
                  <div key={item.name}>
                    {item.hasDropdown ? (
                      <>
                        <button
                          onClick={() => setIsGalleryOpen(!isGalleryOpen)}
                          className={`w-full flex items-center justify-between px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            isActive(item.href)
                              ? 'bg-white/10 text-white'
                              : 'text-gray-300 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {item.name}
                          <ChevronDown 
                            size={16} 
                            className={`transition-transform duration-200 ${isGalleryOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                        {isGalleryOpen && (
                          <div className="ml-4 mt-2 space-y-2">
                            {item.dropdownItems.map((dropItem) => (
                              <Link
                                key={dropItem.name}
                                to={dropItem.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="block px-4 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                              >
                                {dropItem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        to={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isActive(item.href)
                            ? 'bg-white/10 text-white'
                            : 'text-gray-300 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;