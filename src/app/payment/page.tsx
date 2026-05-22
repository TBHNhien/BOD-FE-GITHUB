import PaymentQR from '@/views/PaymentQR/PaymentQR'
import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'

export async function generateMetadata(): Promise<Metadata> {
  
  return {
    title: "Thanh toán đơn hàng",
    description: "Thanh toán đơn hàng MebiFarm qua QR chuyển khoản ngân hàng.",
    keywords: [
      'MebiFarm',
      'payment',
      'thanh toán',
      'QR code',
      'chuyển khoản',
    ],
  }
}

export default function PaymentPage() {
  return <PaymentQR />
}
