'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

export interface ScrollCard {
  id: number;
  title: string;
  description: string;
  color: string;
}

interface HorizontalScrollProps {
  cards?: ScrollCard[];
  speed?: number;
}

const DEFAULT_CARDS: ScrollCard[] = [
  {
    id: 1,
    title: 'Design',
    description: 'Crafting visual experiences that resonate',
    color: '#7c5cbf',
  },
  {
    id: 2,
    title: 'Motion',
    description: 'Bringing interfaces to life with animation',
    color: '#5c8cbf',
  },
  {
    id: 3,
    title: '3D',
    description: 'Immersive three-dimensional environments',
    color: '#bf5c7c',
  },
  {
    id: 4,
    title: 'Code',
    description: 'Clean and performant production code',
    color: '#5cbf8c',
  },
  {
    id: 5,
    title: 'Deploy',
    description: 'Shipping products users love to use',
    color: '#bfa05c',
  },
];

export function HorizontalScroll({
  cards = DEFAULT_CARDS,
  speed = 1,
}: HorizontalScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;

      const scroller = document.getElementById('scroll-root') ?? window;

      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: () => `+=${track.scrollWidth}`,
        scrub: 1,
        scroller,
        onUpdate: (self) => {
          const x = -track.scrollWidth * self.progress * speed;
          gsap.set(track, { x });
        },
      });

      return () => ScrollTrigger.getAll().forEach((t) => t.kill());
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      data-testid="horizontal-scroll"
      style={{ height: '300vh' }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        <div
          ref={trackRef}
          style={{
            display: 'flex',
            alignItems: 'center',
            height: '100%',
            gap: '2rem',
            paddingInline: '2rem',
            width: 'max-content',
          }}
        >
          {cards.map((card) => (
            <div
              key={card.id}
              style={{
                width: 380,
                height: 480,
                borderRadius: 24,
                flexShrink: 0,
                background: `linear-gradient(135deg, ${card.color}22, ${card.color}44)`,
                border: `1px solid ${card.color}66`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '2rem',
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: card.color,
                  marginBottom: '1.5rem',
                  opacity: 0.8,
                }}
              />
              <h3
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: '#fff',
                  marginBottom: '0.75rem',
                }}
              >
                {card.title}
              </h3>
              <p
                style={{
                  fontSize: 15,
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.6,
                }}
              >
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
