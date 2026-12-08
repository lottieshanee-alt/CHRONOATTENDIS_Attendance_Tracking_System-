import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { LANDING_IMAGES, ImageSlot } from './images';

interface PhotoFrameProps {
  slot: ImageSlot;
  className?: string;
  aspectClassName?: string;
  sizes?: string;
  priority?: boolean;
  showLabel?: boolean;
  children?: React.ReactNode;
}

export function PhotoFrame({
  slot,
  className,
  aspectClassName = 'aspect-[4/5] md:aspect-[5/4]',
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  showLabel = false,
  children,
}: PhotoFrameProps) {
  const config = LANDING_IMAGES[slot];

  return (
    <div
      className={cn(
        'relative rounded-[20px] border border-slate-200 overflow-hidden bg-[#e3ecf7]',
        aspectClassName,
        className
      )}
    >
      <Image
        src={config.src}
        alt={config.alt}
        fill
        priority={priority || config.priority}
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: config.objectPosition ?? 'center' }}
      />

      {showLabel && (
        <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-[8px] bg-[#061220]/75 text-white text-xs font-medium">
          {config.label}
        </div>
      )}

      {children}
    </div>
  );
}
