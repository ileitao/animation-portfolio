'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

interface ParallaxImageProps {
  src?: string;
  alt?: string;
  speed?: number;
  height?: number;
  caption?: string;
}

export function ParallaxImage({
  src = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
  alt = 'Parallax image',
  speed = 0.4,
  height = 500,
  caption,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const image = imageRef.current;
      if (!container || !image) return;

      const offset = height * speed;

      gsap.fromTo(
        image,
        { y: -offset },
        {
          y: offset,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      return () => ScrollTrigger.getAll().forEach((t) => t.kill());
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      data-testid="parallax-image"
      style={{
        height,
        width: '100%',
        overflow: 'hidden',
        borderRadius: 16,
        position: 'relative',
      }}
    >
      <div
        ref={imageRef}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: `-${height * speed * 2}px`,
          bottom: `-${height * speed * 2}px`,
          height: `calc(100% + ${height * speed * 4}px)`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </div>
      {caption && (
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '1.5rem',
            background: 'linear-gradient(transparent, rgba(0,0,0,0.6))',
            color: '#fff',
            fontSize: 14,
            borderRadius: '0 0 16px 16px',
          }}
        >
          {caption}
        </div>
      )}
    </div>
  );
}
