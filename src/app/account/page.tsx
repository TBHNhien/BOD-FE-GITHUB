import { DEFAULT_ACCOUNT_TAB, VALID_ACCOUNT_TABS } from '@/constants/account.constant';
import AccountPage from '@/views/Account/AccountPage';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';


export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Tài khoản",
    description: 'MebiFarm Account',
    keywords: ["mebifarm, account, information"],
  };
}

export default async function Page({searchParams}: {searchParams: Promise<{ tab?: string }>}) {
  const params = await searchParams;
  const tab = params.tab;
  if (!tab || !VALID_ACCOUNT_TABS.includes(tab as any)) {
    redirect(`/account?tab=${DEFAULT_ACCOUNT_TAB}`);
  }
  return <AccountPage />;
}
