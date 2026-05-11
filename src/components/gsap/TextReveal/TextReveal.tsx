'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

interface TextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  duration?: number;
  stagger?: number;
  delay?: number;
}

export function TextReveal({
  text,
  as: Tag = 'h2',
  className = '',
  duration = 0.8,
  stagger = 0.08,
  delay = 0,
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const words = text.split(' ').map((word, i) => (
    <span
      key={i}
      style={{
        overflow: 'hidden',
        display: 'inline-block',
        marginRight: '0.3em',
      }}
    >
      <span className="word" style={{ display: 'inline-block' }}>
        {word}
      </span>
    </span>
  ));

  useGSAP(
    () => {
      const els = containerRef.current?.querySelectorAll('.word');
      if (!els?.length) return;

      gsap.fromTo(
        els,
        { y: '110%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration,
          stagger,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        },
      );
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} data-testid="text-reveal">
      <Tag className={className}>{words}</Tag>
    </div>
  );
}
