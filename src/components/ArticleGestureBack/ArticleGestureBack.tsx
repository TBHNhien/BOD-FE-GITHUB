'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { ReactNode, useRef } from 'react';

type Props = {
  children: ReactNode;
};

export default function ArticleGestureBack({ children }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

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
      if (window.history.length > 1) {
        router.back();
      } else {
        router.push(`/media-news${currentQuery ? `?${currentQuery}` : ''}`);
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