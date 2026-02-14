
import { Pizza, Review } from './types';

export const PIZZAS: Pizza[] = [
  {
    id: 1,
    name: "Margherita di Bufala",
    description: "Molho de tomate San Marzano, muçarela de búfala premium, manjericão fresco e azeite extravirgem.",
    price: 68,
    category: 'Tradicional',
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=800",
    popular: true
  },
  {
    id: 2,
    name: "Tartufo e Funghi",
    description: "Mix de cogumelos, creme de trufas brancas, muçarela e finalização com azeite trufado.",
    price: 92,
    category: 'Gourmet',
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800",
    popular: true
  },
  {
    id: 3,
    name: "Burrata & Prosciutto",
    description: "Presunto de Parma 12 meses, burrata cremosa, rúcula e redução de balsâmico.",
    price: 98,
    category: 'Gourmet',
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 10,
    name: "Mortadella e Pistachio",
    description: "Mortadela italiana, stracciatella, pesto de pistache e pistaches granulados.",
    price: 95,
    category: 'Gourmet',
    image: "https://images.unsplash.com/photo-1613564834361-9436948817d1?auto=format&fit=crop&q=80&w=800",
    popular: true
  },
  {
    id: 5,
    name: "Diavola Piccante",
    description: "Salame tipo pepperoni picante, pimenta calabresa, molho de tomate e muçarela.",
    price: 72,
    category: 'Tradicional',
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 12,
    name: "Brie com Damasco",
    description: "Queijo brie derretido, geleia de damasco artesanal e amêndoas laminadas.",
    price: 86,
    category: 'Gourmet',
    image: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 17,
    name: "Cioccolato Belga",
    description: "Chocolate belga meio amargo, morangos frescos e raspas de chocolate branco.",
    price: 62,
    category: 'Doce',
    image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 19,
    name: "Nutella & Avelã",
    description: "Muita Nutella, avelãs tostadas e pó de ouro comestível decorativo.",
    price: 65,
    category: 'Doce',
    image: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&q=80&w=800"
  }
];

export const CHEFS = [
  {
    name: "Lorenzo Rossi",
    role: "Master Pizzaiolo",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=400",
    bio: "Especialista em fermentação natural vindo diretamente de Nápoles."
  },
  {
    name: "Isabella Moretti",
    role: "Chef Executive",
    image: "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&q=80&w=400",
    bio: "Criadora das combinações gourmet que definem a identidade da Bella Notte."
  }
];

export const HOUSE_GALLERY = [
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=600"
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Carolina',
    email: 'carol@exemplo.com',
    phone: '(11) 98888-7777',
    rating: 5,
    comment: 'A melhor pizza que já comi em São Paulo. O ambiente é indescritível e o atendimento impecável.',
    date: '12/10/2023'
  },
  {
    id: '2',
    name: 'Ricardo',
    email: 'ricardo@exemplo.com',
    phone: '(11) 97777-6666',
    rating: 5,
    comment: 'Ingredientes de primeiríssima. A pizza de Tartufo é uma experiência sensorial única.',
    date: '05/11/2023'
  }
];
