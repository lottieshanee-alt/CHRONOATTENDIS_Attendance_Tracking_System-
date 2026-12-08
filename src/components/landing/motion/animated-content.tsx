// Adapted from React Bits AnimatedContent (MIT + Commons Clause — https://reactbits.dev)
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './use-reduced-motion';
import { cn } from '@/lib/utils';

interface AnimatedContentProps {
  children: React.ReactNode;
  direction?: 'up' | 'left' | 'right';
  distance?: number;
  delayMs?: number;
  durationMs?: number;
  className?: string;
}

export function AnimatedContent({
  children,
  direction = 'up',
  distance = 18,
  delayMs = 0,
  durationMs = 450,
  className,
}: AnimatedContentProps) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialTransform =
    direction === 'left'
      ? `translate3d(-${distance}px, 0, 0)`
      : direction === 'right'
        ? `translate3d(${distance}px, 0, 0)`
        : `translate3d(0, ${distance}px, 0)`;

  return (
    <div
      ref={ref}
      className={cn('motion-animated-content', className)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : initialTransform,
        transitionProperty: 'opacity, transform',
        transitionDuration: `${durationMs}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}
