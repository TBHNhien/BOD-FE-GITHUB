import { StaticImageData } from 'next/image';
import { appImages } from './appInfo';

export const ACCOUNT_TABS = {
    INFORMATION: 'information',
    COLLABORATOR: 'collaborator',
    COLLABORATOR_OVERVIEW: 'collaborator-overview',
    COLLABORATOR_COMMISSION_HISTORY: 'collaborator-commission-history',
    COLLABORATOR_WITHDRAW_HISTORY: 'collaborator-withdraw-history',
    ADDRESS: 'address',
    ORDERS: 'orders',
    RECURRING_ORDER: 'recurring-order',
    PAYMENT: 'payment',
    SUBSCRIPTION: 'subscription',
    RANKING: 'ranking',
    POINTS: 'points',
    VOUCHER: 'voucher',
    FAQ: 'faq',
    NOTIFICATION: 'notification',
} as const;

export type AccountTab = (typeof ACCOUNT_TABS)[keyof typeof ACCOUNT_TABS];

export const DEFAULT_ACCOUNT_TAB: AccountTab = ACCOUNT_TABS.INFORMATION;

export const VALID_ACCOUNT_TABS: AccountTab[] = Object.values(ACCOUNT_TABS);

export type AccountMenuItem = {
    label: string;
    tab: AccountTab;
    icon?: StaticImageData | string;
    children?: AccountMenuItem[];
};

export const accountMenu: AccountMenuItem[] = [
    {
        label: 'Thông tin cá nhân',
        tab: ACCOUNT_TABS.INFORMATION,
        icon: appImages.CircleUser,
    },
    {
        label: 'Cộng tác viên',
        tab: ACCOUNT_TABS.COLLABORATOR,
        icon: appImages.User,
        children: [
            {
                label: 'Tổng quan',
                tab: ACCOUNT_TABS.COLLABORATOR_OVERVIEW,
            },
            {
                label: 'Lịch sử hoa hồng',
                tab: ACCOUNT_TABS.COLLABORATOR_COMMISSION_HISTORY,
            },
            {
                label: 'Lịch sử rút hoa hồng',
                tab: ACCOUNT_TABS.COLLABORATOR_WITHDRAW_HISTORY,
            },
        ],
    },
    {
        label: 'Địa chỉ nhận hàng',
        tab: ACCOUNT_TABS.ADDRESS,
        icon: appImages.iconMapPin,
    },
    {
        label: 'Đơn hàng của tôi',
        tab: ACCOUNT_TABS.ORDERS,
        icon: appImages.ShoppingCart,
    },
    {
        label: 'Đơn hàng định kỳ',
        tab: ACCOUNT_TABS.RECURRING_ORDER,
        icon: appImages.Repeat,
    },
    // {
    //     label: 'Quản lý thanh toán',
    //     tab: ACCOUNT_TABS.PAYMENT,
    //     icon: appImages.CreditCard,
    // },
    // {
    //     label: 'Đăng ký định kỳ',
    //     tab: ACCOUNT_TABS.SUBSCRIPTION,
    //     icon: appImages.Repeat,
    // },
    {
        label: 'Quy chế xếp hạng',
        tab: ACCOUNT_TABS.RANKING,
        icon: appImages.Crown,
    },
    {
        label: 'Lịch sử điểm thưởng',
        tab: ACCOUNT_TABS.POINTS,
        icon: appImages.History,
    },
    {
        label: 'Voucher',
        tab: ACCOUNT_TABS.VOUCHER,
        icon: appImages.TicketPercent,
    },
];

export const generalMenu: AccountMenuItem[] = [
    {
        label: 'Thông báo',
        tab: ACCOUNT_TABS.NOTIFICATION,
        icon: appImages.Bell,
    },
    // {
    //     label: 'Câu hỏi thường gặp',
    //     tab: ACCOUNT_TABS.FAQ,
    //     icon: appImages.CircleHelp,
    // },
];

export const COLLABORATOR_STATUS = {
  DRAFT: 'Draft',
  PENDING: 'Pending',
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  REJECTED: 'Rejected',
  APPROVED: 'Approved',
} as const