'use client';

import React from 'react';
import { AnimatedContent } from './animated-content';

interface RevealProps {
  children: React.ReactNode;
  direction?: 'up' | 'left' | 'right';
  delayMs?: number;
  className?: string;
}

export function Reveal({
  children,
  direction = 'up',
  delayMs = 0,
  className,
}: RevealProps) {
  return (
    <AnimatedContent
      direction={direction}
      delayMs={delayMs}
      className={className}
    >
      {children}
    </AnimatedContent>
  );
}
