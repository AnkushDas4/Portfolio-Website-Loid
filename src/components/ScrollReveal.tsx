import React, { useEffect, useRef, useState } from 'react';

type RevealCallback = () => void;

const callbackMap = new WeakMap<Element, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 40) {
            const cb = callbackMap.get(entry.target);
            if (cb) {
              cb();
              callbackMap.delete(entry.target);
            }
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: '200px 0px 40px 0px',
        threshold: 0.01,
      }
    );
  }
  return sharedObserver;
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delayMs = 0,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    if (window.matchMedia('(max-width: 768px)').matches) return true;
    if (!('IntersectionObserver' in window)) return true;
    return false;
  });

  useEffect(() => {
    if (isVisible) return;

    const mobileMql = window.matchMedia('(max-width: 768px)');
    if (mobileMql.matches) {
      setIsVisible(true);
      return;
    }

    const handleMobileMatch = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setIsVisible(true);
      }
    };
    mobileMql.addEventListener('change', handleMobileMatch);

    const el = ref.current;
    if (!el) {
      setIsVisible(true);
      return () => mobileMql.removeEventListener('change', handleMobileMatch);
    }

    // Immediately reveal if already within or above the viewport on mount
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 120) {
      setIsVisible(true);
      return () => mobileMql.removeEventListener('change', handleMobileMatch);
    }

    const observer = getSharedObserver();
    if (!observer) {
      setIsVisible(true);
      return () => mobileMql.removeEventListener('change', handleMobileMatch);
    }

    const revealIfInView = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight + 240) {
        setIsVisible(true);
      }
    };

    callbackMap.set(el, () => setIsVisible(true));
    observer.observe(el);
    window.addEventListener('hashchange', revealIfInView, { passive: true });
    window.addEventListener('scroll', revealIfInView, { passive: true });

    return () => {
      mobileMql.removeEventListener('change', handleMobileMatch);
      callbackMap.delete(el);
      observer.unobserve(el);
      window.removeEventListener('hashchange', revealIfInView);
      window.removeEventListener('scroll', revealIfInView);
    };
  }, [isVisible]);

  return (
    <div
      ref={ref}
      style={delayMs > 0 && isVisible ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:transform-none ${
        isVisible ? 'opacity-100 transform-none' : 'opacity-0 translate-y-3'
      } ${className}`}
    >
      {children}
    </div>
  );
};
