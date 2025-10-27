import { Product } from '@/types';

export const sampleProducts: Product[] = [
  {
    id: 'sample-shortbread',
    name: 'Royal Highland Shortbread',
    description: 'Authentic Scottish shortbread made with real butter. Crispy, buttery, and delicious - a true taste of Scotland.',
    price: 120.00,
    image: '/api/placeholder/400/400',
    category: 'Biscuits & Snacks',
    inStock: true,
    stock: 100, // 100 units available
    rating: 4.8,
    reviewCount: 45,
    unit: 'per 200g pack'
  },
  {
    id: 'sample-tea',
    name: 'Earl Grey Tea',
    description: 'Premium Earl Grey tea with bergamot oil. Perfect for afternoon tea time.',
    price: 85.50,
    image: '/api/placeholder/400/400',
    category: 'Hot Drinks',
    inStock: true,
    stock: 5, // Only 5 left to test low stock
    rating: 4.6,
    reviewCount: 23,
    unit: 'per 100 tea bags'
  },
  {
    id: 'sample-milk',
    name: 'British Whole Milk',
    description: 'Fresh whole milk imported from British farms. Rich and creamy.',
    price: 45.75,
    image: '/api/placeholder/400/400',
    category: 'Dairy & Milk',
    inStock: false,
    stock: 0, // Out of stock
    rating: 4.3,
    reviewCount: 12,
    unit: 'per 1L carton'
  }
];

export const categories = [
  'All',
  'Biscuits & Snacks',
  'Dairy & Milk',
  'Rice & Grains',
  'Cooking Oils',
  'Cereals',
  'Canned Fish',
  'Condiments & Sauces',
  'Desserts & Puddings',
  'Hot Drinks'
];