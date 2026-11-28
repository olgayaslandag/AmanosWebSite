'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AMANOS_LOGO_LIGHT, AMANOS_LOGO_PRIMARY } from '@/data/amanosData';
import { cn } from '@/lib/utils';

interface AmanosLogoProps {
  tone?: 'light' | 'dark';
  className?: string;
}

function AmanosLogoInner({
  src,
  tone,
  className,
}: {
  src: string;
  tone: 'light' | 'dark';
  className?: string;
}) {
  const [stage, setStage] = useState<'next' | 'raw' | 'fallback'>(src ? 'next' : 'fallback');

  if (stage === 'fallback') {
    return (
      <span
        className={cn(
          'inline-flex items-center font-semibold tracking-[0.22em] text-lg uppercase whitespace-nowrap shrink-0',
          tone === 'light' ? 'text-white' : 'text-slate-900',
          className
        )}
      >
        AMANOS
      </span>
    );
  }

  const imgClasses = cn(
    'h-9 md:h-10 w-auto object-contain shrink-0',
    tone === 'light' ? 'brightness-0 invert' : '',
    className
  );

  if (stage === 'raw') {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt="Amanos Aluminium Systems"
        referrerPolicy="no-referrer"
        onError={() => setStage('fallback')}
        className={imgClasses}
      />
    );
  }

  return (
    <Image
      src={src}
      alt="Amanos Aluminium Systems"
      width={210}
      height={60}
      sizes="210px"
      priority
      referrerPolicy="no-referrer"
      onError={() => setStage('raw')}
      className={imgClasses}
    />
  );
}

export function AmanosLogo({ tone = 'light', className }: AmanosLogoProps) {
  const src = tone === 'light' ? AMANOS_LOGO_LIGHT : AMANOS_LOGO_PRIMARY;
  return <AmanosLogoInner key={src} src={src} tone={tone} className={className} />;
}
