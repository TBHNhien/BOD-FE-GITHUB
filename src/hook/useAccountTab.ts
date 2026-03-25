'use client';
import { AccountTab, DEFAULT_ACCOUNT_TAB, VALID_ACCOUNT_TABS } from '@/constants/account.constant';
import { useSearchParams } from 'next/navigation';

export const useAccountTab = (): AccountTab => {
    const searchParams = useSearchParams();
    const tab = searchParams.get('tab');

    if (!tab || !VALID_ACCOUNT_TABS.includes(tab as AccountTab)) {
        return DEFAULT_ACCOUNT_TAB;
    }

    return tab as AccountTab;
};