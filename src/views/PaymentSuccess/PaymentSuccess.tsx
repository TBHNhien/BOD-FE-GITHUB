'use client';

import Lottie from 'lottie-react';
import React from 'react';
import successAnimation from "@/public/images/animation/success.json";
import { Button } from '@/components/ui/button';
import { useRouter, useSearchParams } from 'next/navigation';

const PaymentSuccess = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const isFromApp = searchParams.get("from_app") === "1";
  const platform = searchParams.get("platform");
  const isAppPlatform = platform === "android" || platform === "ios";
  const isAppView = isFromApp && isAppPlatform;

  const handleBackToApp = () => {
    const nativeMessage = {
      type: "NAVIGATE_NATIVE",
      target: "order",
      source: "payment_success_cta",
    };
    try {
        const payload = JSON.stringify(nativeMessage);
        if ((window as any).FlutterChannel?.postMessage) {
            (window as any).FlutterChannel.postMessage(payload);
            return;
        }
        if ((window as any).webkit?.messageHandlers?.mebiApp?.postMessage) {
            (window as any).webkit.messageHandlers.mebiApp.postMessage(nativeMessage);
            return;
        }
    } catch (error) {
      console.error("Native bridge error:", error);
    }
  };

  const handleContinueWeb = () => {
    router.push("/account?tab=orders");
  };

  return (
    <div className='bg-[#FFF8F5] w-full py-3'>
      <div className='container-page min-h-[45vh] md:min-h-[51vh] items-center justify-center gap-5 py-3 flex flex-col'>
        <Lottie
          animationData={successAnimation}
          loop={false}
          autoPlay
          style={{ height: 150, width: 150, margin: "0 auto" }}
        />

        <h3 className='font-medium text-xl text-[#EB5E25] text-center'>
          Cảm ơn bạn đã đặt hàng tại Mebifarm
        </h3>

        <Button
          onClick={isAppView ? handleBackToApp : handleContinueWeb}
          className='shadow-sm bg-[#EB5E25] text-sm font-medium text-[#FAFAFA] rounded-[8px] hover:bg-[#EB5E25]'
        >
          {isAppView ? "Quay về app Mebifarm" : "Xem đơn hàng"}
        </Button>
      </div>
    </div>
  );
};

export default PaymentSuccess;
