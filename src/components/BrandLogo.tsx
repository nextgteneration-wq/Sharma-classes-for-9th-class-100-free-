import React, { useState } from 'react';
import { BRAND_LOGO_PATH } from '../data/curriculumIndex';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-9 h-9',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
};

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'sm', className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span
        aria-hidden="true"
        className={`${SIZE_CLASSES[size]} rounded-xl bg-blue-600 text-white font-display font-bold flex items-center justify-center shrink-0 text-sm ${className}`}
      >
        SC9
      </span>
    );
  }

  return (
    <img
      src={BRAND_LOGO_PATH}
      alt="Sharma Classes for Ninth Class emblem"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`${SIZE_CLASSES[size]} object-contain mix-blend-multiply shrink-0 rounded-lg ${className}`}
    />
  );
};
