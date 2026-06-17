'use client';

import MenuItem from '@/components/auth/MenuItem';
import Breadcrumb from '@/components/layout/breadcrumb';
import { ACCOUNT_TABS, accountMenu, generalMenu } from '@/constants/account.constant';
import { appImages } from '@/constants/appInfo';
import { useAccountTab } from '@/hook/useAccountTab';
import { usePhoneConfirmed } from '@/hook/usePhoneConfirmed';

import { User } from '@/interface/auth';
import { logOut } from '@/redux/store/slices/auth/authSlice.reducer';
import { openVerifyPhone } from '@/redux/store/slices/auth/authModal.reducer';
import { AppDispatch, RootState } from '@/redux/store/store';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import { signOut } from 'next-auth/react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Order from './components/Order/Order';
import PersonalInfomation from './components/PersonalInfo/components/PersonalInfomation';
import DeliveryAddress from './components/DeliveryAddress/DeliveryAddress';
import Voucher from './components/Voucher/Voucher';
import RatingRegulations from './components/Rating/RatingRegulations';
import RecurringOrders from './components/RecurringOrder/RecurringOrder';
import Subscription from './components/Subscription/Subscription';
import PointHistory from './components/PointHistory/PointHistory';
import Notification from './components/Notification/Notification';
import CollaboratorPage from './components/Collaborator/CollaboratorPage';

const AccountPage = () => {
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    const user: User = useSelector((state: RootState) => state.auth.user);
    const affiliateInfo = useSelector((state: RootState) => state.auth.affiliate);
    const currentTab = useAccountTab();
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();
    const isPhoneConfirmed = usePhoneConfirmed();

    const onLogOut = async () => {
        dispatch(logOut(null));
        const res = await signOut({
            redirect: false,
            callbackUrl: '/',
        });
        router.replace(res.url || '/');
    };

    useEffect(() => {
        const breadcrumbMap = {
            [ACCOUNT_TABS.INFORMATION]: 'Thông tin cá nhân',
            [ACCOUNT_TABS.COLLABORATOR_OVERVIEW]: 'Tổng quan',
            [ACCOUNT_TABS.ADDRESS]: 'Địa chỉ nhận hàng',
            [ACCOUNT_TABS.ORDERS]: 'Đơn hàng của tôi',
            // [ACCOUNT_TABS.PAYMENT]: 'Quản lý thanh toán',
            [ACCOUNT_TABS.SUBSCRIPTION]: 'Đăng ký định kỳ',
            [ACCOUNT_TABS.RECURRING_ORDER]: 'Đơn hàng định kỳ',
            [ACCOUNT_TABS.RANKING]: 'Quy chế xếp hạng',
            [ACCOUNT_TABS.POINTS]: 'Lịch sử điểm thưởng',
            [ACCOUNT_TABS.VOUCHER]: 'Voucher',
            [ACCOUNT_TABS.NOTIFICATION]: 'Thông báo',
            // [ACCOUNT_TABS.FAQ]: 'Câu hỏi thường gặp',
        };
        setCrumb({
            name: breadcrumbMap[currentTab],
            pathname: '#',
        });
    }, [currentTab, setCrumb]);

    useEffect(() => {
        if (currentTab && user && !isPhoneConfirmed) {
            dispatch(openVerifyPhone());
        }
    }, [isPhoneConfirmed, currentTab, user, dispatch]);

    return (
        <div className="w-full bg-[#FFF8F5] py-3">
            <div className="container-page flex flex-col gap-2 py-3 xl1440:px-0">
                <Breadcrumb />

                <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch">
                    <aside className="w-full shrink-0 lg:w-[256px] hidden md:block">
                        <div className="overflow-hidden rounded-[8px] border bg-white shadow-sm">
                            <div className="flex items-center gap-3 border-b py-2 px-4">
                                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[8px]">
                                    <Image
                                        src={user?.avatar || appImages.userDefault}
                                        alt={user?.fullName || 'user'}
                                        width={40}
                                        height={40}
                                        className="h-full w-full rounded-[8px] border object-cover"
                                    />
                                </div>

                                <div className="min-w-0">
                                    <h3 className="truncate text-base font-bold text-[#0A0A0A]">
                                        {user?.fullName}
                                    </h3>
                                </div>
                            </div>

                            <div className="py-2 text-sm">
                                <h3 className="px-4 font-bold text-[#737373]">Tài khoản</h3>
                                    <div className="px-2">
                                        {accountMenu.map((item) => (
                                            <MenuItem
                                                key={item.tab}
                                                label={item.label}
                                                tab={item.tab}
                                                href={`/account?tab=${item.tab}`}
                                                icon={item.icon}
                                                childrenItems={item.children}
                                            />
                                        ))}
                                    </div>

                                <div className="my-2 border-t" />

                                <h3 className="px-4 font-bold text-[#737373]">Thông tin chung</h3>
                                <div className="px-2">
                                    {generalMenu.map((item) => (
                                        <MenuItem
                                            key={item.tab}
                                            label={item.label}
                                            tab={item.tab}
                                            href={`/account?tab=${item.tab}`}
                                            icon={item.icon}
                                        />
                                    ))}

                                </div>
                                <div className="my-2 border-t" />
                                <div className='px-2'>
                                    <MenuItem
                                        icon={appImages.LogOut}
                                        label="Đăng xuất"
                                        danger
                                        onClick={onLogOut}
                                    />
                                </div>
                            </div>
                        </div>
                    </aside>

                    <main className="min-w-0 flex-1 rounded-[8px] bg-white shadow-sm">
                        {currentTab === ACCOUNT_TABS.INFORMATION && <PersonalInfomation />}
                        {currentTab == ACCOUNT_TABS.COLLABORATOR_OVERVIEW && <CollaboratorPage />}
                        {currentTab === ACCOUNT_TABS.ADDRESS && <DeliveryAddress />}
                        {currentTab === ACCOUNT_TABS.ORDERS && <Order />}
                        {currentTab === ACCOUNT_TABS.RECURRING_ORDER && <RecurringOrders />}
                        {/* {currentTab === ACCOUNT_TABS.PAYMENT && <div className='p-4'>Quản lý thanh toán (Coming Soon)</div>} */}
                        {currentTab === ACCOUNT_TABS.SUBSCRIPTION && <Subscription />}
                        {currentTab === ACCOUNT_TABS.RANKING && <RatingRegulations />}
                        {currentTab === ACCOUNT_TABS.POINTS && <PointHistory />}
                        {currentTab === ACCOUNT_TABS.VOUCHER && <Voucher />}
                        {currentTab === ACCOUNT_TABS.NOTIFICATION && <Notification />}
                        {/* {currentTab === ACCOUNT_TABS.FAQ && } */}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default AccountPage;