import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface AsaKutaLogoProps {
  className?: string;
  isDark?: boolean;
}

export const AsaKutaLogo: React.FC<AsaKutaLogoProps> = ({ className = "h-10 w-auto" }) => {
  const { t } = useLanguage();
  return (
    <img 
      src="https://i.ibb.co.com/yHyFhty/Chat-GPT-Image-28-Agu-2026-10-20-26.png" 
      alt={t('logo.alt')} 
      className={`${className} object-contain transition-transform`}
      loading="eager"
    />
  );
};

export default AsaKutaLogo;
