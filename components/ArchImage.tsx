'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ArchImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  variant?: 'photo' | 'section';
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
}

function ArchImageInner({
  src,
  alt,
  className,
  fallbackTitle,
  variant = 'photo',
  fill = false,
  priority = false,
  sizes,
}: ArchImageProps) {
  const [stage, setStage] = useState<'next' | 'raw' | 'fallback'>(src ? 'next' : 'fallback');

  if (stage === 'fallback' || !src) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center p-6 text-center select-none',
          variant === 'section'
            ? 'bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 text-slate-700'
            : 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-slate-300',
          fill && 'absolute inset-0 w-full h-full',
          className
        )}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 opacity-40 mb-2" />
        <span className="text-xs font-medium tracking-wider uppercase opacity-75">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  if (stage === 'raw') {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setStage('fallback')}
        className={cn(fill && 'absolute inset-0 w-full h-full', className)}
      />
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes || '100vw'}
        priority={priority}
        referrerPolicy="no-referrer"
        onError={() => setStage('raw')}
        className={className}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={800}
      sizes={sizes || '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setStage('raw')}
      className={className}
    />
  );
}

export function ArchImage(props: ArchImageProps) {
  return <ArchImageInner key={props.src} {...props} />;
}
