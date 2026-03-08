import Voucher from '@/views/Voucher/Voucher';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Voucher",
    description: 'MebiFarm Voucher',
    keywords: [`mebifarm, voucher`],
  };
}

export default async function VoucherPage() {
  return (
    <Voucher />
  )
}
