import type { CartItem, CartSummary } from './types';

export const USE_MOCK_CART = true;

export const mockCartItems: CartItem[] = [
  {
    id: '1',
    name: 'Trứng Gà Pinky Egg - Hộp 12 Quả',
    imageSrc: '/images/content/singleChickenEgg.webp',
    unitPrice: 50000,
    originalPrice: 100000,
    discountPercentage: 50,
    quantity: 1,
    isAvailable: true,
  },
  {
    id: '2',
    name: 'Trứng Gà Pinky Egg - Hộp 8 Quả ',
    imageSrc: '/images/content/chickenEggsSoldOut.jpg',
    unitPrice: 50000,
    quantity: 2,
    isAvailable: true,
  },
  {
    id: '3',
    name: 'Trứng Gà Pinky Egg - Hộp 6 Quả',
    imageSrc: '/images/content/centuryEggs.jpg',
    unitPrice: 50000,
    quantity: 1,
    isAvailable: false,
  },
];

export const mockCartSummary: CartSummary = {
  subtotal: 150000,
  discount: 0,
  total: 100000,
};
