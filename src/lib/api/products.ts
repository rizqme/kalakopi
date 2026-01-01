import productsData from '@/data/products.json';

export interface Product {
  id: string;
  name: {
    en: string;
    de: string;
  };
  description: {
    en: string;
    de: string;
  };
  roastLevel: {
    en: string;
    de: string;
  };
  price: number;
  currency: string;
  image: string;
  category: 'roasted' | 'green';
  origin: string;
  elevation: number;
  isBestSeller: boolean;
  inStock: boolean;
}

export async function getProducts(): Promise<Product[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return productsData.products as Product[];
}

export async function getBestSellers(limit: number = 4): Promise<Product[]> {
  const products = await getProducts();
  return products
    .filter(product => product.isBestSeller)
    .slice(0, limit);
}

export async function getProductsByCategory(category: 'roasted' | 'green'): Promise<Product[]> {
  const products = await getProducts();
  return products.filter(product => product.category === category);
}

export async function getProductById(id: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find(product => product.id === id) || null;
}