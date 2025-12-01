export interface Testimonial {
  id: number;
  name: string;
  role: string; 
  avatarUrl: string;
  stars: number;
  comment: string;
}

export const mockTestimonials: Testimonial[] = [
  
  {
    id: 1,
    name: "Juliana Santos",
    role: "Iniciante na área",
    avatarUrl: "https://randomuser.me/api/portraits/women/34.jpg",
    stars: 5,
    comment: "Eu não sabia absolutamente nada de IA e Programação. O curso me pegou pela mão e me deu a confiança para aplicar para vagas que eu jamais sonharia."
  },
  
  {
    id: 2,
    name: "Ricardo Mendes",
    role: "Desenvolvedor Sênior",
    avatarUrl: "https://randomuser.me/api/portraits/men/22.jpg",
    stars: 5,
    comment: "Eu já tinha a expertise técnica, mas faltava a consolidação. O método me deu a direção exata para transformar meu conhecimento em resultado financeiro."
  },
  
  {
    id: 3,
    name: "Ana Clara",
    role: "Migrando de área",
    avatarUrl: "https://randomuser.me/api/portraits/women/41.jpg",
    stars: 5,
    comment: "Decidir mudar de carreira aos 35 anos foi assustador, mas esta foi a melhor decisão. O conteúdo é prático e focado no que o mercado realmente precisa."
  },
  
  {
    id: 4,
    name: "Bruno Oliveira",
    role: "Empreendedor",
    avatarUrl: "https://randomuser.me/api/portraits/men/50.jpg",
    stars: 5,
    comment: "Em menos de 3 meses, consegui automatizar processos na minha empresa que economizaram milhares. Isso não é um curso, é um investimento."
  },
    {
    id: 5,
    name: "Bruno Oliveira",
    role: "Empreendedor",
    avatarUrl: "https://randomuser.me/api/portraits/men/50.jpg",
    stars: 5,
    comment: "Em menos de 3 meses, consegui automatizar processos na minha empresa que economizaram milhares. Isso não é um curso, é um investimento."
  }
];
  // Adicione mais depoimentos conforme necessário
    