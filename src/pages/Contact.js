import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { mockData } from '../mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    isCompany: '',
    cnpj: '',
    eventType: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Validação de CNPJ
  const validateCNPJ = (cnpj) => {
    cnpj = cnpj.replace(/[^\d]/g, '');
    
    if (cnpj.length !== 14) return false;
    
    // Elimina CNPJs inválidos conhecidos
    if (/^(\d)\1{13}$/.test(cnpj)) return false;
    
    // Valida DVs
    let tamanho = cnpj.length - 2;
    let numeros = cnpj.substring(0, tamanho);
    let digitos = cnpj.substring(tamanho);
    let soma = 0;
    let pos = tamanho - 7;
    
    for (let i = tamanho; i >= 1; i--) {
      soma += numeros.charAt(tamanho - i) * pos--;
      if (pos < 2) pos = 9;
    }
    
    let resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
    if (resultado != digitos.charAt(0)) return false;
    
    tamanho = tamanho + 1;
    numeros = cnpj.substring(0, tamanho);
    soma = 0;
    pos = tamanho - 7;
    
    for (let i = tamanho; i >= 1; i--) {
      soma += numeros.charAt(tamanho - i) * pos--;
      if (pos < 2) pos = 9;
    }
    
    resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
    if (resultado != digitos.charAt(1)) return false;
    
    return true;
  };

  // Validação de Email
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) return false;
    if (!email.endsWith('.com') && !email.endsWith('.com.br')) return false;
    return true;
  };

  // Validação de Telefone
  const validatePhone = (phone) => {
    const cleaned = phone.replace(/\D/g, '');
    // Formato: (DD) 9XXXX-XXXX = 11 dígitos
    if (cleaned.length !== 11) return false;
    // Verifica se o terceiro dígito é 9
    if (cleaned.charAt(2) !== '9') return false;
    return true;
  };

  // Máscara de CNPJ
  const maskCNPJ = (value) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2')
      .replace(/(-\d{2})\d+?$/, '$1');
  };

  // Máscara de Telefone
  const maskPhone = (value) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .replace(/(-\d{4})\d+?$/, '$1');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    // Aplicar máscaras
    if (name === 'cnpj') {
      newValue = maskCNPJ(value);
    } else if (name === 'phone') {
      newValue = maskPhone(value);
    }

    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

    // Limpar erro do campo quando usuário começar a digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Validar nome
    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }

    // Validar email
    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'E-mail inválido. Deve conter @ e terminar com .com ou .com.br';
    }

    // Validar telefone
    if (!formData.phone.trim()) {
      newErrors.phone = 'Telefone é obrigatório';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Telefone inválido. Formato: (DD) 9XXXX-XXXX';
    }

    // Validar se é empresa
    if (!formData.isCompany) {
      newErrors.isCompany = 'Por favor, selecione uma opção';
    }

    // Validar CNPJ se for empresa
    if (formData.isCompany === 'sim') {
      if (!formData.cnpj.trim()) {
        newErrors.cnpj = 'CNPJ é obrigatório para empresas';
      } else if (!validateCNPJ(formData.cnpj)) {
        newErrors.cnpj = 'CNPJ inválido';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    // Simular envio do formulário
    setTimeout(() => {
      setIsSubmitted(true);
      setIsLoading(false);
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        isCompany: '',
        cnpj: '',
        eventType: '',
        message: ''
      });
      setErrors({});
    }, 2000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefones",
      details: [mockData.company.phone1, mockData.company.phone2],
      action: `tel:${mockData.company.phone1.replace(/\D/g, '')}`
    },
    {
      icon: Mail,
      title: "E-mails",
      details: [mockData.company.email, mockData.company.emailVendas],
      action: `mailto:${mockData.company.email}`
    },
    {
      icon: MapPin,
      title: "...",
      details: [mockData.company.address],
      action: "#"
    },
    {
      icon: Clock,
      title: "...",
      details: ["..."],
      action: "#"
    }
  ];

  const eventTypes = [
    "Decoração Natalina",
    "Evento Publico",
    "Festa Pública",
    "...",
    "Aniversário da Cidade",
    "...",
    "Festival",
    "Outro"
  ];

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Entre em <span className="text-[#A2D148]">Contato</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Solicite xxxx xxxxxx xxxxxx e xxxx como podemos xxxxxx xx xxxx xxx xxxx xxxxxxx
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Formulário */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-2xl">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Entre em  <span className="text-[#A2D148]">contato</span>
            </h2>
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Nome Completo *
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`border-gray-300 focus:border-[#A2D148] focus:ring-[#A2D148] ${errors.name ? 'border-red-500' : ''}`}
                      placeholder="Seu nome completo"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      E-mail *
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`border-gray-300 focus:border-[#A2D148] focus:ring-[#A2D148] ${errors.email ? 'border-red-500' : ''}`}
                      placeholder="seu@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Telefone *
                    </label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`border-gray-300 focus:border-[#A2D148] focus:ring-[#A2D148] ${errors.phone ? 'border-red-500' : ''}`}
                      placeholder="(xx) 9xxxx-xxxx"
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      É Empresa/Organização? *
                    </label>
                    <select
                      name="isCompany"
                      value={formData.isCompany}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#A2D148] focus:ring-[#A2D148] bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${errors.isCompany ? 'border-red-500' : ''}`}
                    >
                      <option value="">Selecione</option>
                      <option value="sim">Sim</option>
                      <option value="nao">Não</option>
                    </select>
                    {errors.isCompany && <p className="text-red-500 text-sm mt-1">{errors.isCompany}</p>}
                  </div>
                </div>

                {/* Campo CNPJ - aparece apenas se for empresa */}
                {formData.isCompany === 'sim' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      CNPJ *
                    </label>
                    <Input
                      type="text"
                      name="cnpj"
                      value={formData.cnpj}
                      onChange={handleInputChange}
                      className={`border-gray-300 focus:border-[#A2D148] focus:ring-[#A2D148] ${errors.cnpj ? 'border-red-500' : ''}`}
                      placeholder="00.000.000/0000-00"
                      maxLength={18}
                    />
                    {errors.cnpj && <p className="text-red-500 text-sm mt-1">{errors.cnpj}</p>}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Tipo de Evento
                  </label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#A2D148] focus:ring-[#A2D148] bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="">Selecione o tipo de evento</option>
                    {eventTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Mensagem
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="border-gray-300 focus:border-[#A2D148] focus:ring-[#A2D148]"
                    placeholder="Conte-nos mais sobre seu projeto..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#A2D148] text-gray-900 hover:bg-[#8BC34A] py-3 text-lg font-semibold rounded-full"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-gray-900 border-t-transparent mr-2"></div>
                      Enviando...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <Send size={20} className="mr-2" />
                      Entrar em Contato 
                    </div>
                  )}
                </Button>

                <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                  * Campos obrigatórios.
                </p>
              </form>
            ) : (
              <div className="text-center py-12">
                <div className="bg-[#A2D148]/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="text-[#A2D148]" size={40} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Solicitação Enviada!
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Recebemos sua solicitação de contato. Nossa equipe entrará em contato em breve.
                </p>
                <Button
                  onClick={() => setIsSubmitted(false)}
                  variant="outline"
                  className="border-[#A2D148] text-[#A2D148] hover:bg-[#A2D148] hover:text-gray-900"
                >
                  Enviar Nova Solicitação
                </Button>
              </div>
            )}
          </div>

          {/* Informações de Contato */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Informações de <span className="text-[#A2D148]">Contato</span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                Entre em contato conosco através dos canais abaixo ou preencha o formulário para duvidas e informacoes.
              </p>
            </div>

            <div className="grid gap-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#A2D148]/10 rounded-full w-12 h-12 flex items-center justify-center group-hover:bg-[#A2D148]/20 transition-colors">
                      <info.icon className="text-[#A2D148]" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {info.title}
                      </h3>
                      <div className="space-y-1">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-gray-600 dark:text-gray-300">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cidades Atendidas */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Cidades Atendidas
              </h3>
              <div className="flex flex-wrap gap-2">
                {mockData.cities.map((city, index) => (
                  <span
                    key={index}
                    className="bg-[#A2D148]/20 text-[#A2D148] px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
