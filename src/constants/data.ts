import { VoucherItem } from "@/views/Voucher/components/DiscountVouchers"
import { PointVoucherItem } from "@/views/Voucher/components/PointVouchers"
import { VOUCHER_TYPES } from "@/views/Voucher/types"

const deliveryAddresses = [
  {
    id: 1,
    name: 'Nguyễn Văn An',
    phone: '(+84) 0123 456 789',
    address: '123 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
    tags: [
      { label: 'Nhà riêng', variant: 'success' },
      { label: 'Mặc định', variant: 'danger' },
    ],
  },
  {
    id: 2,
    name: 'Trần Thị Bình',
    phone: '(+84) 0987 654 321',
    address: '456 Lê Lợi, Phường 4, Quận Gò Vấp, TP. Hồ Chí Minh',
    tags: [{ label: 'Nhà riêng', variant: 'success' }],
  },
  {
    id: 3,
    name: 'Lê Minh Tuấn',
    phone: '(+84) 0912 345 678',
    address: '789 Trần Hưng Đạo, Phường Cầu Ông Lãnh, Quận 1, TP. Hồ Chí Minh',
    tags: [{ label: 'Công ty', variant: 'info' }],
  },
  {
    id: 4,
    name: 'Phạm Hoàng Nam',
    phone: '(+84) 0909 876 543',
    address: '321 Võ Văn Tần, Phường 5, Quận 3, TP. Hồ Chí Minh',
    tags: [{ label: 'Công ty', variant: 'info' }],
  },
]


const mockVouchers: VoucherItem[] = [
  {
    id: '1',
    type: VOUCHER_TYPES.DISCOUNT,
    title: 'Giảm 30% tối đa 50K',
    minOrder: 'Đơn từ 100.000đ',
    expiry: '10/12/2026',
    discountLabel: 'Giảm 20%',
    isExpired: false,
  },
  {
    id: '2',
    type: VOUCHER_TYPES.FREESHIP,
    title: 'Freeship 20K',
    minOrder: 'Đơn từ 100.000đ',
    expiry: '10/12/2026',
    discountLabel: 'Freeship',
    isExpired: false,
  },
  {
    id: '3',
    type: VOUCHER_TYPES.DISCOUNT,
    title: 'Giảm 20K',
    minOrder: 'Đơn từ 100.000đ',
    expiry: '10/12/2026',
    discountLabel: 'Giảm 20K',
    isExpired: false,
  },
  {
    id: '4',
    type: VOUCHER_TYPES.DISCOUNT,
    title: 'Giảm 20K',
    minOrder: 'Đơn từ 100.000đ',
    expiry: '10/12/2026',
    discountLabel: 'Giảm 20K',
    isExpired: true,
  },
]

const mockPointVouchers: PointVoucherItem[] = [
  {
    id: '1',
    title: 'Giảm 5%',
    minOrder: 'Đơn từ 100.000đ',
    points: 30,
    discountLabel: 'Giảm 20%',
    isExpired: false,
  },
  {
    id: '2',
    title: 'Giảm 5%',
    minOrder: 'Đơn từ 100.000đ',
    points: 30,
    discountLabel: 'Giảm 20%',
    isExpired: false,

  },
  {
    id: '3',
    title: 'Giảm 5%',
    minOrder: 'Đơn từ 100.000đ',
    points: 30,
    discountLabel: 'Giảm 20%',
    isExpired: true,
  },
]


export { deliveryAddresses, mockVouchers, mockPointVouchers }