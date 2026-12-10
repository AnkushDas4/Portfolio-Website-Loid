import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [overIframe, setOverIframe] = useState(false);
  const visibleRef = useRef(false);
  const hoveredRef = useRef(false);
  const overIframeRef = useRef(false);

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const ringScale = useMotionValue(1);
  const dotScale = useMotionValue(1);

  const ringRef = useRef<HTMLDivElement>(null);

  // Smooth spring physics for outer trailing circle & scale
  const ringX = useSpring(mouseX, { stiffness: 460, damping: 32 });
  const ringY = useSpring(mouseY, { stiffness: 460, damping: 32 });
  const smoothRingScale = useSpring(ringScale, { stiffness: 420, damping: 28 });

  useEffect(() => {
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const setIframeHover = (active: boolean) => {
      if (overIframeRef.current !== active) {
        overIframeRef.current = active;
        setOverIframe(active);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      setIframeHover(target?.tagName === 'IFRAME');
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
        document.documentElement.classList.add('custom-cursor-active');
      }
    };

    const handleMouseDown = () => {
      ringScale.set(0.75);
      dotScale.set(0.6);
    };

    const handleMouseUp = () => {
      ringScale.set(hoveredRef.current ? 1.35 : 1);
      dotScale.set(hoveredRef.current ? 0.5 : 1);
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
      setIframeHover(false);
      document.documentElement.classList.remove('custom-cursor-active');
    };

    const handleMouseEnter = () => {
      visibleRef.current = true;
      setIsVisible(true);
      setIframeHover(false);
      document.documentElement.classList.add('custom-cursor-active');
    };

    const handleInteractiveOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const isIframe = target?.tagName === 'IFRAME';
      setIframeHover(isIframe);

      const interactive =
        !isIframe &&
        Boolean(
          target?.closest('a, button, input, textarea, select, [role="button"], .cursor-pointer')
        );
      if (interactive !== hoveredRef.current) {
        hoveredRef.current = interactive;
        ringScale.set(interactive ? 1.35 : 1);
        dotScale.set(interactive ? 0.5 : 1);
        if (ringRef.current) {
          ringRef.current.dataset.hovered = interactive ? 'true' : 'false';
        }
      }
    };

    const handleWindowBlur = () => {
      if (document.activeElement?.tagName === 'IFRAME') {
        setIframeHover(true);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    window.addEventListener('blur', handleWindowBlur);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseover', handleInteractiveOver, { passive: true });

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('blur', handleWindowBlur);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseover', handleInteractiveOver);
    };
  }, [mouseX, mouseY, ringScale, dotScale]);

  if (!isVisible || typeof document === 'undefined') return null;

  return createPortal(
    <div
      data-testid="custom-cursor"
      className={`hidden md:block pointer-events-none fixed top-0 left-0 z-[99999] transition-opacity duration-150 ${
        overIframe ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Outer Smooth Trailing Ring */}
      <motion.div
        ref={ringRef}
        data-hovered="false"
        style={{
          x: ringX,
          y: ringY,
          scale: smoothRingScale,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-slate-400/45 dark:border-slate-500/45 data-[hovered=true]:border-blue-500/85 data-[hovered=true]:bg-blue-500/10 transition-[border-color,background-color] duration-150 will-change-transform"
      />

      {/* Inner Crisp Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          scale: dotScale,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shadow-sm will-change-transform"
      />
    </div>,
    document.body
  );
};
