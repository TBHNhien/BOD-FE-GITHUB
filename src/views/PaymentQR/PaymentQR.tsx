'use client'

import { useEffect, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'

import { AppDispatch, RootState } from '@/redux/store/store'

import { parseAndValidatePaymentParams } from './payment.utils'
import ActivePaymentPage from './components/ActivePaymentPage'
import InvalidPaymentPage from './components/InvalidPaymentPage'
import TokenExpiredPage from './components/TokenExpiredPage'
import { clearBuyNowItem, clearCart } from '@/redux/store/slices/cart/cat.reducer'
import { RemoveCart, RemoveCartByNow } from '@/lib/helper'
import { usePreventInspect } from '@/hook/usePreventInspect'

export default function PaymentQR() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const user = useSelector((state: RootState) => state.auth.user);
  const basketId = useSelector((state: RootState) => state.cart.basketId);
  const dispatch = useDispatch<AppDispatch>()

  usePreventInspect();
  useEffect(() => {
    if(user && basketId){
      dispatch(clearCart());
      dispatch(clearBuyNowItem());
      RemoveCart();
      RemoveCartByNow();
    }
  }, [dispatch, user, basketId])

  const qrCodeFromRedux = useSelector(
    (state: RootState) => state.cart.qrCode,
  )

  const validationResult = useMemo(
    () => parseAndValidatePaymentParams(searchParams),
    [searchParams],
  )

  if (
    validationResult.status === 'missing_params' ||
    validationResult.status === 'invalid_amount' ||
    validationResult.status === 'invalid_token'
  ) {
    return (
      <InvalidPaymentPage
        message="Đường dẫn thanh toán không hợp lệ"
        description="Vui lòng kiểm tra lại hoặc tạo đơn hàng mới."
        onBack={() => router.push('/')}
      />
    )
  }

  if (validationResult.status === 'token_expired') {
    return <TokenExpiredPage />
  }

  const { params } = validationResult

  return (
    <ActivePaymentPage
      qr={params.qr}
      code={params.code}
      amount={params.amount}
      token={params.token}
      qrCodeFromRedux={qrCodeFromRedux}
      isTokenMismatch={validationResult.status === 'token_mismatch'}
    />
  )
}