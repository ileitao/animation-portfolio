'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

interface MagneticButtonProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export function MagneticButton({
  children,
  strength = 40,
  className = '',
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const onMove = (e: MouseEvent) => {
        const { left, top, width, height } = el.getBoundingClientRect();
        const cx = left + width / 2;
        const cy = top + height / 2;
        const dx = ((e.clientX - cx) / (width / 2)) * strength;
        const dy = ((e.clientY - cy) / (height / 2)) * strength;
        gsap.to(el, { x: dx, y: dy, duration: 0.4, ease: 'power2.out' });
      };

      const onLeave = () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      };

      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);

      return () => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      };
    },
    { scope: ref },
  );

  return (
    <button
      ref={ref}
      data-testid="magnetic-button"
      className={`px-8 py-4 rounded-full border border-white/20 text-white font-medium
        bg-white/5 hover:bg-white/10 transition-colors cursor-pointer select-none
        ${className}`}
    >
      {children}
    </button>
  );
}
