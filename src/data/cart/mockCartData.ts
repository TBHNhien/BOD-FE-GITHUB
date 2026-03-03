import type { CartItem, CartSummary } from './types';

export const USE_MOCK_CART = true;

export const mockCartItems: CartItem[] = [
  {
    id: '1',
    name: 'Trứng Gà Pinky Egg - Hộp 12 Quả',
    imageSrc: 'https://nld.mediacdn.vn/Images/Uploaded/Share/2010/08/10/trungga.jpg',
    unitPrice: 50000,
    quantity: 1,
    isAvailable: true,
  },
  {
    id: '2',
    name: 'Trứng Gà Pinky Egg - Hộp 8 Quả ',
    imageSrc: 'https://cdn.kienthuc.net.vn/images/86a49b066213e41de7042d3bf80a0b848c346041c75de415263b2c74cab7ad7422629c2c032d01c0387b0f248f5160b9/trung-ga2.jpg',
    unitPrice: 50000,
    quantity: 2,
    isAvailable: true,
  },
  {
    id: '3',
    name: 'Trứng Gà Pinky Egg - Hộp 6 Quả',
    imageSrc: 'https://get.pxhere.com/photo/flower-food-eat-cuisine-egg-close-up-nutrition-nest-chicken-eggs-macro-photography-white-eggs-824789.jpg',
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
