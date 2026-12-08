// Adapted from React Bits CountUp (MIT + Commons Clause — https://reactbits.dev)
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './use-reduced-motion';

interface CountUpProps {
  to: number;
  from?: number;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function CountUp({
  to,
  from = 0,
  durationMs = 700,
  prefix = '',
  suffix = '',
  className,
}: CountUpProps) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(reducedMotion ? to : from);
  const startedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      const frame = requestAnimationFrame(() => setValue(to));
      return () => cancelAnimationFrame(frame);
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const frame = requestAnimationFrame(() => setValue(to));
      return () => cancelAnimationFrame(frame);
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || startedRef.current) return;
        startedRef.current = true;
        observer.disconnect();

        const startTime = performance.now();
        const tick = (now: number) => {
          if (document.hidden) {
            rafId = requestAnimationFrame(tick);
            return;
          }
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(from + (to - from) * eased));
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          }
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [to, from, durationMs, reducedMotion]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {reducedMotion ? to : value}
      {suffix}
    </span>
  );
}
