import { useState } from 'react';

interface MposLogoProps {
  inverted?: boolean;
  size?: 'sm' | 'md';
}

export function MposLogo({ inverted = false, size = 'sm' }: MposLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const heightClass = size === 'md' ? 'h-9' : 'h-8';
  const boxPaddingClass = size === 'md' ? 'h-9 px-2.5' : 'h-8 px-2';

  if (imgFailed) {
    return (
      <div
        role="img"
        aria-label="MingPos"
        className={`inline-flex items-center justify-center rounded-[4px] bg-[#0f360a] shrink-0 ${boxPaddingClass} ${
          inverted ? 'border border-white/25' : 'border border-[#d9d9d9]'
        }`}
      >
        <span className="font-display font-bold tracking-tight text-[#12ff00] text-lg leading-none select-none">
          MingPos
          <sup className="text-[9px] font-semibold ml-0.5 align-super">®</sup>
        </span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center rounded-[4px] overflow-hidden shrink-0 ${
        inverted
          ? 'border border-white/25 bg-[#0f360a]'
          : 'bg-[#0f360a]'
      }`}
    >
      <img
        src="/assets/aistudio/image_3397f3ec.png"
        alt="MingPos"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${heightClass} w-auto object-contain block`}
      />
    </div>
  );
}
