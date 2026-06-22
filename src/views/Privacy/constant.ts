import PaymentPolicy from "./Components/PaymentPolicy";
import AffiliatePolicy from "./Components/AffiliatePolicy";
import GeneralPolicy from "./Components/General";
import CommissionPolicy from "./Components/CommissionPolicy";

export const TABS = [
    { id: 'privacy', label: 'Chính sách chung', Component: GeneralPolicy },
    { id: 'affiliate', label: 'Chính sách cộng tác viên', Component: AffiliatePolicy },
    { id: 'commission', label: 'Chính sách hoa hồng', Component: CommissionPolicy },
    { id: 'payment', label: 'Chính sách thanh toán', Component: PaymentPolicy },
] as const;

export type TabId = typeof TABS[number]['id'];