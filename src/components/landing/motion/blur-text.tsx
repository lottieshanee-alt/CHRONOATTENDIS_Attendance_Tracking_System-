// Adapted from React Bits BlurText (MIT + Commons Clause — https://reactbits.dev)
'use client';

import React from 'react';
import { useReducedMotion } from './use-reduced-motion';
import { cn } from '@/lib/utils';

interface BlurTextProps {
  text: string;
  className?: string;
  delayMs?: number;
}

export function BlurText({ text, className, delayMs = 60 }: BlurTextProps) {
  const reducedMotion = useReducedMotion();
  const words = text.split(' ');

  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={cn('inline', className)}>
      <span className="sr-only">{text}</span>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="inline-block motion-blur-word"
          style={{
            animationName: 'heroRise',
            animationDuration: '500ms',
            animationTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            animationDelay: `${index * delayMs}ms`,
            animationFillMode: 'both',
          }}
        >
          {word}
          {index < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  );
}
