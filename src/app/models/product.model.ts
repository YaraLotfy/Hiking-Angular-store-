export interface Product {
  id: number;
  name: string;
  category: 'packs' | 'apparel' | 'camping' | 'navigation';
  price: number;
  rating: number;
  description: string;
  highlights: string[];
  image: string;
  stock: number;
}
