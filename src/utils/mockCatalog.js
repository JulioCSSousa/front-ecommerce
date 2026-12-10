const STORAGE_KEY = 'lardocear_mock_catalog';

const initialProducts = [
  {
    id: 'mock-1',
    name: 'Organizador modular para cozinha',
    category: 'Cozinha & mesa',
    price: 64.9,
    saleType: 'affiliate',
    affiliateLink: 'https://www.amazon.com.br/',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=720&q=80',
    description: 'Organizador versátil para manter os itens essenciais sempre à mão.',
    isActive: true,
  },
  {
    id: 'mock-2',
    name: 'Luminária de mesa em madeira',
    category: 'Decoração & iluminação',
    price: 129.9,
    saleType: 'dropshipping',
    affiliateLink: '',
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=720&q=80',
    description: 'Luz aconchegante para transformar seu cantinho de leitura.',
    isActive: true,
  },
  {
    id: 'mock-3',
    name: 'Cesto organizador em fibra natural',
    category: 'Organização',
    price: 89.9,
    saleType: 'affiliate',
    affiliateLink: 'https://www.mercadolivre.com.br/',
    imageUrl: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=720&q=80',
    description: 'Uma solução bonita e prática para organizar os ambientes.',
    isActive: true,
  },
  {
    id: 'mock-4',
    name: 'Jogo de cama em algodão',
    category: 'Cama, mesa & banho',
    price: 189.9,
    saleType: 'dropshipping',
    affiliateLink: '',
    imageUrl: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=720&q=80',
    description: 'Conforto e toque macio para renovar o quarto.',
    isActive: false,
  },
];

export function getMockProducts() {
  const savedProducts = localStorage.getItem(STORAGE_KEY);
  if (!savedProducts) {
    saveMockProducts(initialProducts);
    return initialProducts;
  }

  const products = JSON.parse(savedProducts);
  if (!Array.isArray(products)) {
    throw new Error('O catálogo demonstrativo salvo neste navegador está inválido.');
  }

  return products;
}

export function saveMockProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export function createMockProductId() {
  return `mock-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export const mockProductCategories = [
  'Cozinha & mesa',
  'Organização',
  'Decoração & iluminação',
  'Cama, mesa & banho',
  'Limpeza & lavanderia',
  'Utilidades domésticas',
];
