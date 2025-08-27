import { Product } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: "Vestido Floral Mexicano",
    price: 850,
    image: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400",
    provider: "Artesanías Oaxaca",
    type: "vestidos",
    popular: true
  },
  {
    id: 2,
    name: "Camisa Bordada Tradicional",
    price: 650,
    image: "https://images.pexels.com/photos/2043590/pexels-photo-2043590.jpeg?auto=compress&cs=tinysrgb&w=400",
    provider: "Textiles Chiapas",
    type: "camisas",
    popular: true
  },
  {
    id: 3,
    name: "Falda Artesanal",
    price: 450,
    image: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400",
    provider: "Artesanías Oaxaca",
    type: "faldas"
  },
  {
    id: 4,
    name: "Huipil Bordado a Mano",
    price: 1200,
    image: "https://images.pexels.com/photos/2043590/pexels-photo-2043590.jpeg?auto=compress&cs=tinysrgb&w=400",
    provider: "Textiles Puebla",
    type: "blusas",
    popular: true
  },
  {
    id: 5,
    name: "Pantalón de Manta",
    price: 380,
    image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400",
    provider: "Textiles Chiapas",
    type: "pantalones"
  },
  {
    id: 6,
    name: "Blusa Campesina",
    price: 520,
    image: "https://images.pexels.com/photos/2043590/pexels-photo-2043590.jpeg?auto=compress&cs=tinysrgb&w=400",
    provider: "Artesanías Michoacán",
    type: "blusas"
  },
  {
    id: 7,
    name: "Vestido de Gala Bordado",
    price: 1500,
    image: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400",
    provider: "Textiles Puebla",
    type: "vestidos",
    popular: true
  },
  {
    id: 8,
    name: "Camisa Guayabera",
    price: 720,
    image: "https://images.pexels.com/photos/2043590/pexels-photo-2043590.jpeg?auto=compress&cs=tinysrgb&w=400",
    provider: "Artesanías Yucatán",
    type: "camisas"
  }
];

export const providers = [...new Set(products.map(p => p.provider))];
export const types = [...new Set(products.map(p => p.type))];

// Logos y colores para los proveedores
export const providerLogos: Record<string, { color: string; bgColor: string; initial: string }> = {
  "Artesanías Oaxaca": { color: "#DC2626", bgColor: "#FEE2E2", initial: "O" },
  "Textiles Chiapas": { color: "#059669", bgColor: "#D1FAE5", initial: "C" },
  "Textiles Puebla": { color: "#7C3AED", bgColor: "#EDE9FE", initial: "P" },
  "Artesanías Michoacán": { color: "#EA580C", bgColor: "#FED7AA", initial: "M" },
  "Artesanías Yucatán": { color: "#0891B2", bgColor: "#CFFAFE", initial: "Y" }
};

// Íconos para tipos de prenda
export const typeIcons: Record<string, { emoji: string; color: string; bgColor: string }> = {
  "vestidos": { emoji: "👗", color: "#EC4899", bgColor: "#FCE7F3" },
  "camisas": { emoji: "👔", color: "#3B82F6", bgColor: "#DBEAFE" },
  "faldas": { emoji: "🩱", color: "#F59E0B", bgColor: "#FEF3C7" },
  "blusas": { emoji: "👚", color: "#EF4444", bgColor: "#FEE2E2" },
  "pantalones": { emoji: "👖", color: "#6366F1", bgColor: "#E0E7FF" }
};