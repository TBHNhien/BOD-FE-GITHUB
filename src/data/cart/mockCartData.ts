import type { CartItem, CartSummary, Voucher } from '../../views/CartPage/types/types';

export const USE_MOCK_CART = true;

export const mockCartItems: CartItem[] = [
  {
    id: '1',
    name: 'Trứng Gà Pinky Egg - Hộp 6 Quả dài ơi là dài dài ơi là dài dài thiệt là dài i là dài dài thiệt là dài dài dài thiệt là dài dài',
    imageSrc: '/images/content/singleChickenEgg.webp',
    unitPrice: 50000,
    originalPrice: 100000,
    discountPercentage: 50,
    quantity: 1,
    isAvailable: true,
  },
  {
    id: '2',
    name: 'Trứng Gà Pinky Egg - Hộp 6 Quả dài ơi là dài dài ơi là dài dài thiệt là dài i là dài dài thiệt là dài dài dài thiệt là dài dài',
    imageSrc: '/images/content/chickenEggsSoldOut.jpg',
    unitPrice: 50000,
    quantity: 2,
    isAvailable: true,
  },
  {
    id: '3',
    name: 'Trứng Gà Pinky Egg - Hộp 6 Quả dài ơi là dài dài ơi là dài dài thiệt là dài i là dài dài thiệt là dài dài dài thiệt là dài dài',
    imageSrc: '/images/content/chickenEggsSoldOut.jpg',
    unitPrice: 50000,
    quantity: 7,
    isAvailable: true,
  },
  {
    id: '4',
    name: 'Trứng Gà Pinky Egg - Hộp 6 Quả dài ơi là dài dài ơi là dài dài thiệt là dài i là dài dài thiệt là dài dài dài thiệt là dài dài',
    imageSrc: '/images/content/centuryEggs.jpg',
    unitPrice: 50000,
    quantity: 1,
    isAvailable: false,
  },
    {
    id: '5',
    name: 'Trứng Gà Pinky Egg - Hộp 6 Quả dài ơi là dài dài ơi là dài dài thiệt là dài i là dài dài thiệt là dài dài dài thiệt là dài dài',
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

export const mockVouchers: Voucher[] = [
  { code: 'GIAM20%', description: 'Giảm ngay 20% cho đơn hàng từ 100.000đ', discountAmount: 20000 },
  { code: 'MAGIAMGIA', description: 'Giảm 10.000đ cho đơn hàng từ 50.000đ', discountAmount: 10000 },
];
