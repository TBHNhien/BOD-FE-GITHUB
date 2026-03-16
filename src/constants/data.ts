import { PointVoucherItem } from "@/views/Voucher/components/PointVouchers"
import { appImages } from "./appInfo"
import { VoucherItem } from "@/views/Voucher/components/DiscountVouchers"
import { VOUCHER_TYPES } from "@/views/Voucher/types"
import { InfrastructureItem } from "@/interface/infrastructure";

type Tag = {
  name: string;
  value: string;
};

export const deliveryAddresses = [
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

export const mockVouchers: VoucherItem[] = [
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

export const mockPointVouchers: PointVoucherItem[] = [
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

export const ProductsCampaign = [
  {
    id: 112,
    name: "Trứng cút",
    sku: "PRD1773384101",
    slug: "trung-cut",
    description: "",
    sellingPrice: 100000,
    discount: 0,
    stockQuantity: 1000,
    stockThreshold: 100000,
    soldQuantity: 0,
    isActive: true,
    productType: "Single",
    kind: "Sale",
    defaultImageUrl: appImages.egg1.src,
    documentIds: []
  },
  {
    id: 113,
    name: "Trứng cút",
    sku: "PRD1773384101",
    slug: "trung-cut",
    description: "",
    sellingPrice: 100000,
    discount: 0,
    stockQuantity: 1000,
    stockThreshold: 100000,
    soldQuantity: 0,
    isActive: true,
    productType: "Single",
    kind: "Sale",
    defaultImageUrl: appImages.egg2.src,
    documentIds: []
  },
  {
    id: 114,
    name: "Trứng cút",
    sku: "PRD1773384101",
    slug: "trung-cut",
    description: "",
    sellingPrice: 100000,
    discount: 0,
    stockQuantity: 1000,
    stockThreshold: 100000,
    soldQuantity: 0,
    isActive: true,
    productType: "Single",
    kind: "Sale",
    defaultImageUrl: appImages.egg3.src,
    documentIds: []
  },
  {
    id: 115,
    name: "Trứng cút",
    sku: "PRD1773384101",
    slug: "trung-cut",
    description: "",
    sellingPrice: 100000,
    discount: 0,
    stockQuantity: 1000,
    stockThreshold: 100000,
    soldQuantity: 0,
    isActive: true,
    productType: "Single",
    kind: "Sale",
    defaultImageUrl: appImages.egg4.src,
    documentIds: []
  },
  {
    id: 116,
    name: "Trứng cút",
    sku: "PRD1773384101",
    slug: "trung-cut",
    description: "",
    sellingPrice: 100000,
    discount: 0,
    stockQuantity: 1000,
    stockThreshold: 100000,
    soldQuantity: 0,
    isActive: true,
    productType: "Single",
    kind: "Sale",
    defaultImageUrl: appImages.egg5.src,
    documentIds: []
  },
  {
    id: 117,
    name: "Trứng cút",
    sku: "PRD1773384101",
    slug: "trung-cut",
    description: "",
    sellingPrice: 100000,
    discount: 0,
    stockQuantity: 1000,
    stockThreshold: 100000,
    soldQuantity: 0,
    isActive: true,
    productType: "Single",
    kind: "Sale",
    defaultImageUrl: appImages.egg6.src,
    documentIds: []
  },
  {
    id: 118,
    name: "Trứng cút",
    sku: "PRD1773384101",
    slug: "trung-cut",
    description: "",
    sellingPrice: 100000,
    discount: 0,
    stockQuantity: 1000,
    stockThreshold: 100000,
    soldQuantity: 0,
    isActive: true,
    productType: "Single",
    kind: "Sale",
    defaultImageUrl: appImages.egg7.src,
    documentIds: []
  },
  {
    id: 119,
    name: "Trứng cút",
    sku: "PRD1773384101",
    slug: "trung-cut",
    description: "",
    sellingPrice: 100000,
    discount: 0,
    stockQuantity: 1000,
    stockThreshold: 100000,
    soldQuantity: 0,
    isActive: true,
    productType: "Single",
    kind: "Sale",
    defaultImageUrl: appImages.egg8.src,
    documentIds: []
  },
]

export const ProductsCate = [
  {
    id: 1,
    title: "Trứng gà thuần chay Pinky cao cấp",
    slug: "trung-ga-pinky-egg-hop-cam-10-qua",
    sold: "341.7K đã bán",
    price: 50000,
    oldPrice: 0,
    image: appImages.pac1
  },
  {
    id: 2,
    title: "Trứng gà thuần chay Pinky cao cấp",
    slug: "trung-ga-pinky-egg-hop-cam-10-qua",
    sold: "341.7K đã bán",
    price: 50000,
    oldPrice: 0,
    image: appImages.pac2
  },
  {
    id: 3,
    title: "Trứng gà thuần chay Pinky cao cấp",
    slug: "trung-ga-pinky-egg-hop-cam-10-qua",
    sold: "341.7K đã bán",
    price: 50000,
    oldPrice: 100000,
    image: appImages.pac3
  },
  {
    id: 4,
    title: "Trứng gà thuần chay Pinky cao cấp",
    slug: "trung-ga-pinky-egg-hop-cam-10-qua",
    sold: "341.7K đã bán",
    price: 50000,
    oldPrice: 0,
    image: appImages.pac4
  },
  {
    id: 5,
    title: "Trứng gà thuần chay Pinky cao cấp",
    slug: "trung-ga-pinky-egg-hop-cam-10-qua",
    sold: "341.7K đã bán",
    price: 50000,
    oldPrice: 0,
    image: appImages.pac5
  },
  {
    id: 6,
    title: "Trứng gà thuần chay Pinky cao cấp",
    slug: "trung-ga-pinky-egg-hop-cam-10-qua",
    sold: "341.7K đã bán",
    price: 50000,
    oldPrice: 100000,
    image: appImages.pac6
  },
  {
    id: 7,
    title: "Trứng gà thuần chay Pinky cao cấp",
    slug: "trung-ga-pinky-egg-hop-cam-10-qua",
    sold: "341.7K đã bán",
    price: 50000,
    oldPrice: 0,
    image: appImages.pac7
  },
  {
    id: 8,
    title: "Trứng gà thuần chay Pinky cao cấp",
    slug: "trung-ga-pinky-egg-hop-cam-10-qua",
    sold: "341.7K đã bán",
    price: 50000,
    oldPrice: 0,
    image: appImages.pac8
  },
  {
    id: 9,
    title: "Trứng gà thuần chay Pinky cao cấp",
    slug: "trung-ga-pinky-egg-hop-cam-10-qua",
    sold: "341.7K đã bán",
    price: 50000,
    oldPrice: 0,
    image: appImages.egg7
  },
  {
    id: 10,
    title: "Trứng gà thuần chay Pinky cao cấp",
    slug: "trung-ga-pinky-egg-hop-cam-10-qua",
    sold: "341.7K đã bán",
    price: 50000,
    oldPrice: 0,
    image: appImages.egg6
  },
  {
    id: 11,
    title: "Trứng gà thuần chay Pinky cao cấp",
    slug: "trung-ga-pinky-egg-hop-cam-10-qua",
    sold: "341.7K đã bán",
    price: 50000,
    oldPrice: 100000,
    image: appImages.egg1
  },
  {
    id: 12,
    title: "Trứng gà thuần chay Pinky cao cấp",
    slug: "trung-ga-pinky-egg-hop-cam-10-qua",
    sold: "341.7K đã bán",
    price: 50000,
    oldPrice: 0,
    image: appImages.egg4
  }
]

export const SORT_TAGS: Tag[] = [
  { name: "Bán chạy", value: "best_seller" },
  { name: "Mới nhất", value: "newest" },
  { name: "Giá giảm dần", value: "price_desc" },
  { name: "Giá tăng dần", value: "price_asc" },
];

export const CommentTags: Tag[] = [
  { name: "Trứng", value: "egg" },
  { name: "MebiFarm", value: "mebifarm" },
  { name: "Gà", value: "chicken" },
  { name: "Môi trường sống", value: "living_enviroment" },
  { name: "Thực phẩm", value: "food" },
];

export const mockCartItems: any[] = [
  {
    id: 1,
    name: 'Trứng Gà Pinky Egg - Hộp 6 Quả dài ơi là dài dài ơi là dài dài thiệt là dài i là dài dài thiệt là dài dài dài thiệt là dài dài',
    imageSrc: appImages.cartItem,
    unitPrice: 80000,
    originalPrice: 100000,
    quantity: 1,
    isAvailable: true,
  },
  {
    id: 2,
    name: 'Trứng Gà Pinky Egg - Hộp 6 Quả dài ơi là dài dài ơi là dài dài thiệt là dài i là dài dài thiệt là dài dài dài thiệt là dài dài',
    imageSrc: appImages.cartItem,
    unitPrice: 60000,
    originalPrice: 0,
    quantity: 1,
    isAvailable: true,
  },
];

export const InfrastructureData: InfrastructureItem[] = [
  {
    id: 1,
    image: appImages.iconFarm,
    title: "Chuồng trại",
    description: "Được thiết kế và sản xuất bởi các tập đoàn danh tiếng như Hytem (Nhật Bản) và Big Herdsman (Trung Quốc), đảm bảo tiêu chuẩn an toàn sinh học và điều kiện nuôi dưỡng tối ưu"
  },
  {
    id: 2,
    image: appImages.DrainageSystem,
    title: "Hệ thống xử lý nước",
    description: "Nước thải: Xử lý đạt chuẩn loại A, giúp bảo vệ môi trường. Nước uống: Sử dụng công nghệ UF giúp loại bỏ tạp chất nhưng vẫn giữ lại các khoáng chất thiết yếu."
  },
  {
    id: 3,
    image: appImages.AirSystem,
    title: "Hệ thống xử lý phân và không khí",
    description: "Áp dụng công nghệ Compost trong xử lý phân, giảm thiểu mùi hôi và tái sử dụng phân làm phân bón. Hệ thống xử lý không khí đảm bảo môi trường chuồng luôn thông thoáng, loại bỏ mùi hôi của phân gà."
  },
  {
    id: 4,
    image: appImages.EggCollectSystem,
    title: "Hệ thống thu gom và đóng gói trứng",
    description: "Được ứng dụng công nghệ đóng gói của tập đoàn Nabel (Nhật Bản) với quy trình đường đi một chiều, từ lúc trứng đẻ ra, được xử lý, đóng gói cho đến khi đến tay người tiêu dùng; đảm bảo mỗi quả trứng có chất lượng đồng nhất và minh bạch."
  },
  {
    id: 5,
    image: appImages.Factory,
    title: "Nhà máy sản xuất thức ăn",
    description: "Sản xuất thức ăn ngay tại trại theo công thức dinh dưỡng khoa học, 100% thức ăn chay - không đạm động vật, đảm bảo gà luôn được cung cấp thức ăn tươi."
  },
  {
    id: 6,
    image: appImages.ElectricalSystem,
    title: "Hệ thống điện năng lượng tái tạo",
    description: "Đầu tư vào năng lượng sạch, góp phần giảm chi phí vận hành và bảo vệ môi trường."
  }
]