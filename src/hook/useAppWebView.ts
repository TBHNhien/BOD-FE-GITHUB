'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';

export const useAppWebView = () => {
  const searchParams = useSearchParams();
  return useMemo(() => {
    const fromApp = searchParams.get('from_app') === '1';
    const platform = searchParams.get('platform');

    const isIOS = platform === 'ios';
    const isAndroid = platform === 'android';

    const isAppWebView = fromApp && (isIOS || isAndroid);

    return {
      fromApp,
      platform,
      isIOS,
      isAndroid,
      isAppWebView,
    };
  }, [searchParams]);
};