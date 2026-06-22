'use client';

import { useLocale } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import { ReactNode, useRef } from 'react';

type Props = {
  children: ReactNode;
};

export default function ArticleGestureBack({ children }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const locale = useLocale();

  const startXRef = useRef(0);
  const startYRef = useRef(0);

  const fromApp = searchParams.get('from_app') === '1';
  const currentQuery = searchParams.toString();

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!fromApp) return;

    const touch = e.touches[0];
    startXRef.current = touch.clientX;
    startYRef.current = touch.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!fromApp) return;

    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - startXRef.current;
    const deltaY = Math.abs(touch.clientY - startYRef.current);

    if (deltaX > 80 && deltaY < 80) {
      sessionStorage.setItem('news_list_back_loading', '1');

      const listUrl = `/${locale}/media-news${currentQuery ? `?${currentQuery}` : ''}`;

      if (window.history.length > 1) {
        router.push(listUrl);
      } else {
        router.push(listUrl);
      }
    }
  };

  return (
    <div
      className="w-full min-h-screen touch-pan-y"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {children}
    </div>
  );
}