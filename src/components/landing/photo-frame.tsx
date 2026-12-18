import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { LANDING_IMAGES, ImageSlot } from './images';

interface PhotoFrameProps {
  slot: ImageSlot;
  scene?: React.ReactNode;
  className?: string;
  aspectClassName?: string;
  sizes?: string;
  priority?: boolean;
  children?: React.ReactNode;
}

export function PhotoFrame({
  slot,
  scene,
  className,
  aspectClassName = 'aspect-[4/3]',
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  children,
}: PhotoFrameProps) {
  const config = LANDING_IMAGES[slot];

  return (
    <div
      className={cn(
        'relative rounded-[20px] border border-slate-200 overflow-hidden bg-[#f1f6fc]',
        aspectClassName,
        className
      )}
    >
      {config.src ? (
        <Image
          src={config.src}
          alt={config.alt}
          fill
          priority={priority || config.priority}
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition: config.objectPosition ?? 'center' }}
        />
      ) : (
        <div
          className="w-full h-full"
          role="img"
          aria-label={config.alt}
        >
          {scene}
        </div>
      )}

      {children}
    </div>
  );
}
