import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

export const FloatingScrollIndicator: React.FC = () => {
  const { pathname } = useLocation();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [scrollable, setScrollable] = useState(false);
  const [thumbHeight, setThumbHeight] = useState(40);
  const [thumbOffset, setThumbOffset] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateIndicator = () => {
      const docEl = document.documentElement;
      const scrollHeight = docEl.scrollHeight;
      const clientHeight = window.innerHeight;
      const maxScroll = scrollHeight - clientHeight;

      if (maxScroll <= 4) {
        setScrollable(false);
        return;
      }

      setScrollable(true);

      const trackEl = trackRef.current;
      const trackHeight = trackEl ? trackEl.clientHeight : Math.max(clientHeight - 192, 120);
      const ratio = clientHeight / scrollHeight;
      const computedThumbHeight = Math.min(Math.max(trackHeight * ratio, 32), trackHeight * 0.55);
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      const maxOffset = Math.max(trackHeight - computedThumbHeight, 0);

      setThumbHeight(computedThumbHeight);
      setThumbOffset(progress * maxOffset);
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateIndicator);
    };

    const handleScroll = () => {
      setIsScrolling(true);
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
      hideTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
      }, 900);
      scheduleUpdate();
    };

    scheduleUpdate();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.documentElement);

    return () => {
      cancelAnimationFrame(rafId);
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver.disconnect();
    };
  }, [pathname]);

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const trackEl = trackRef.current;
    if (!trackEl) return;
    const rect = trackEl.getBoundingClientRect();
    const clickRatio = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll > 0) {
      window.scrollTo({ top: clickRatio * maxScroll, behavior: 'smooth' });
    }
  };

  if (!scrollable) return null;

  return (
    <div
      onClick={handleTrackClick}
      aria-hidden="true"
      className="group fixed right-1.5 top-24 bottom-24 z-40 w-3 flex justify-center cursor-pointer select-none"
    >
      <div
        ref={trackRef}
        className="relative w-[3px] h-full rounded-full bg-slate-900/[0.06] group-hover:bg-slate-900/[0.1] dark:bg-white/10 dark:group-hover:bg-white/20 transition-colors"
      >
        <div
          style={{
            height: `${thumbHeight}px`,
            transform: `translateY(${thumbOffset}px)`,
          }}
          className={`w-[3px] rounded-full transition-colors duration-200 will-change-transform ${
            isScrolling
              ? 'bg-blue-600/80 dark:bg-blue-400/90'
              : 'bg-slate-400/70 group-hover:bg-blue-600/80 dark:bg-slate-500/80 dark:group-hover:bg-blue-400/90'
          }`}
        />
      </div>
    </div>
  );
};
