
export const mockData = {
  // Informações da empresa
  company: {
    name: "Drial Eventos",
    tagline: "Transformando momentos em memórias inesquecíveis",
    description: "Especializada em decoração natalina e eventos corporativos para prefeituras e grandes empresas",
    phone1: "(xx) xxxx-xxxx", 
    phone2: "(xx) xxxx-xxxx",
    email: "contato@drialeventos.com.br",
    emailVendas: "vendas@drialeventos.com.br",
    address: "xxxxx-xxxxx, xxxxxx - xxxxx, xx",
    founded: "2008"
  },

  // História da empresa
  about: {
    history: "xxxxxxx-xxxxxxxx-xxxxxxx fundada com o propósito de criar experiências únicas através de eventos memoráveis. Ao longo dos anos, nos especializamos em decoração natalina para espaços públicos e eventos corporativos de grande porte.",
    mission: "Criar experiências visuais que conectam pessoas e transformam espaços e áreas de lazer em cenários mágicos.",
    vision: "Ser referência nacional em eventos e decoração natalina, reconhecida pela excelência e inovação.",
    values: ["Excelência", "Criatividade", "Compromisso", "Sustentabilidade", "Inovação"]
  },

  // Projetos Natalinos
  christmasProjects: [
    {
      id: 1,
      city: "Curitiba",
      title: "Praça Central de Natal",
      description: "Decoração completa da praça principal com árvore de 15 metros e ornamentos luminosos. Projeto incluiu iluminação especial, decoração temática e estrutura para visitação.",
      date: "Dezembro 2023",
      year: "2023",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&h=600",
      services: ["Decoração", "Iluminação", "Segurança", "Praça de Alimentação"],
      features: ["Praça de Alimentação", "Ambiente Aberto", "Iluminação Especial", "Segurança 24h"]
    },
    {
      id: 2,
      city: "Londrina", 
      title: "Parque de Natal Municipal",
      description: "Transformação do parque municipal em vila natalina com casa do Papai Noel. Evento contou com estrutura completa para receber milhares de visitantes durante todo o mês de dezembro.",
      date: "Dezembro 2023",
      year: "2023",
      image: "https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=800&h=600",
      services: ["Casa do Papai Noel", "Decoração", "Bombeiros", "Prestadores de Serviços"],
      features: ["Casa do Papai Noel", "Ambiente Aberto", "Praça de Alimentação", "Feira de Artesanato"]
    },
    {
      id: 3,
      city: "Maringá",
      title: "Igreja e Bosque Natalino", 
      description: "Decoração de igreja histórica e criação de bosque temático natalino. Projeto especial que combinou tradição religiosa com decoração moderna e sustentável.",
      date: "Dezembro 2022",
      year: "2022",
      image: "/images/slider/projeto_1.jpg",
      services: ["Decoração", "Iluminação", "Segurança"],
      features: ["Ambiente Fechado", "Iluminação Especial", "Decoração Sustentável"]
    }
  ],

  // Eventos
  events: [
    {
      id: 1,
      category: "Corporativo",
      title: "Festa de Fim de Ano - Empresa XYZ",
      description: "Evento corporativo para 500 pessoas com tema natalino. Incluiu decoração completa, buffet, entretenimento e estrutura de som e iluminação profissional.",
      date: "Dezembro 2023",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600",
      features: ["Ambiente Fechado", "Praça de Alimentação", "Palco e Som", "Decoração Temática"]
    },
    {
      id: 2,
      category: "Público",
      title: "Aniversário da Cidade - 150 Anos",
      description: "Festa pública comemorativa com shows e praça de alimentação. Evento de grande porte que reuniu toda a comunidade em uma celebração histórica.",
      date: "Junho 2023",
      image: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800&h=600",
      features: ["Ambiente Aberto", "Praça de Alimentação", "Shows ao Vivo", "Feira de Artesanato"]
    },
    {
      id: 3,
      category: "Festas Temáticas",
      title: "Festa da Uva - Colombo",
      description: "Evento tradicional com decoração temática e estrutura completa. Celebração anual que destaca a cultura e tradição local com muito sabor e diversão.",
      date: "Fevereiro 2023",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600",
      features: ["Ambiente Aberto", "Feira", "Praça de Alimentação", "Apresentações Culturais"]
    }
  ],

  // Galeria (estrutura atualizada)
  gallery: {
    christmas: [
      {
        id: 1,
        title: "Praça Central de Natal",
        city: "Curitiba",
        description: "Decoração completa da praça principal com árvore de 15 metros e ornamentos luminosos. Projeto incluiu iluminação especial, decoração temática e estrutura para visitação.",
        date: "Dezembro 2023",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&h=600",
        category: "Natal",
        features: ["Praça de Alimentação", "Ambiente Aberto", "Iluminação Especial", "Segurança 24h"]
      },
      {
        id: 2,
        title: "Parque de Natal Municipal",
        city: "Londrina",
        description: "Transformação do parque municipal em vila natalina com casa do Papai Noel. Evento contou com estrutura completa para receber milhares de visitantes durante todo o mês de dezembro.",
        date: "Dezembro 2023",
        image: "https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=800&h=600",
        category: "Natal",
        features: ["Casa do Papai Noel", "Ambiente Aberto", "Praça de Alimentação", "Feira de Artesanato"]
      },
      {
        id: 3,
        title: "Igreja e Bosque Natalino",
        city: "Maringá",
        description: "Decoração de igreja histórica e criação de bosque temático natalino. Projeto especial que combinou tradição religiosa com decoração moderna e sustentável.",
        date: "Dezembro 2022",
        image: "/images/slider/projeto_1.jpg",
        category: "Natal",
        features: ["Ambiente Fechado", "Iluminação Especial", "Decoração Sustentável"]
      }
    ],
    events: [
      {
        id: 4,
        title: "Festa de Fim de Ano - Empresa XYZ",
        city: "Curitiba",
        description: "Evento corporativo para 500 pessoas com tema natalino. Incluiu decoração completa, buffet, entretenimento e estrutura de som e iluminação profissional.",
        date: "Dezembro 2023",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600",
        category: "Eventos",
        features: ["Ambiente Fechado", "Praça de Alimentação", "Palco e Som", "Decoração Temática"]
      },
      {
        id: 5,
        title: "Aniversário da Cidade - 150 Anos",
        city: "Cascavel",
        description: "Festa pública comemorativa com shows e praça de alimentação. Evento de grande porte que reuniu toda a comunidade em uma celebração histórica.",
        date: "Junho 2023",
        image: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800&h=600",
        category: "Eventos",
        features: ["Ambiente Aberto", "Praça de Alimentação", "Shows ao Vivo", "Feira de Artesanato"]
      },
      {
        id: 6,
        title: "Festa da Uva - Colombo",
        city: "Colombo",
        description: "Evento tradicional com decoração temática e estrutura completa. Celebração anual que destaca a cultura e tradição local com muito sabor e diversão.",
        date: "Fevereiro 2023",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600",
        category: "Eventos",
        features: ["Ambiente Aberto", "Feira", "Praça de Alimentação", "Apresentações Culturais"]
      }
    ]
  },

  // Serviços
  services: {
    christmas: [
      "Decoração de Praças",
      "Igrejas Temáticas", 
      "Bosques Natalinos",
      "Casa do Papai Noel",
      "Iluminação Especial",
      "Árvores Gigantes"
    ],
    events: [
      "Eventos Corporativos",
      "Festas Públicas",
      "Aniversários de Cidade",
      "Festivais Temáticos",
      "Shows e Apresentações",
      "Estrutura Completa"
    ],
    additional: [
      "Segurança Especializada",
      "Praça de Alimentação",
      "Som e Iluminação",
      "Palcos e Estruturas",
      "Decoração Personalizada"
    ]
  },

  // Redes Sociais
  socialMedia: {
    instagram: "https://instagram.com/drialeventos",
    facebook: "https://facebook.com/drialeventos", 
    linkedin: "https://linkedin.com/company/drialeventos",
    whatsapp: "https://wa.me/5511999999999"
  },

  // Cidades atendidas
  cities: [
    "Curitiba",
    "Londrina",
    "Maringá",
    "Cascavel",
    "Ponta Grossa",
    "Foz do Iguaçu",
    "Colombo",
    "Guarapuava"
  ]
};
