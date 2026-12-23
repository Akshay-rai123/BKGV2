import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

export function EthIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#627EEA" />
      <path d="M16 4.5L15.8 5.2V20.2L16 20.4L23 16.3L16 4.5Z" fill="white" fillOpacity="0.7" />
      <path d="M16 4.5L9 16.3L16 20.4V4.5Z" fill="white" />
      <path d="M16 21.6L15.9 21.8V27.2L16 27.5L23 17.5L16 21.6Z" fill="white" fillOpacity="0.7" />
      <path d="M16 27.5V21.6L9 17.5L16 27.5Z" fill="white" />
      <path d="M16 20.4L23 16.3L16 13.1V20.4Z" fill="white" fillOpacity="0.25" />
      <path d="M9 16.3L16 20.4V13.1L9 16.3Z" fill="white" fillOpacity="0.6" />
    </svg>
  );
}

export function BnbIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#F3BA2F" />
      <path d="M16 7.5L19.8 11.3L18 13.1L16 11.1L14 13.1L12.2 11.3L16 7.5ZM22.2 13.7L24 15.5L22.2 17.3L20.4 15.5L22.2 13.7ZM9.8 13.7L11.6 15.5L9.8 17.3L8 15.5L9.8 13.7ZM16 15.8L17.8 17.6L16 19.4L14.2 17.6L16 15.8ZM16 12L17.8 13.8L16 15.6L14.2 13.8L16 12ZM12.2 19.7L14.1 17.8L16 19.7L16 24.5L12.2 20.7V19.7ZM19.8 19.7L19.8 20.7L16 24.5L16 19.7L17.9 17.8L19.8 19.7Z" fill="white" />
    </svg>
  );
}

export function AvaxIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#E84142" />
      <path d="M20.8 21.5H24.5L17.2 8.8C16.7 7.9 15.3 7.9 14.8 8.8L12.3 13.2L14.7 17.3L17.2 13L20.8 21.5ZM13.8 21.5L10.7 16.1L7.5 21.5H13.8ZM15.8 19.2L13.3 14.8L10.9 19.2H15.8Z" fill="white" />
    </svg>
  );
}

export function UsdtIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#26A17B" />
      <path d="M18.2 13.2V11.5H23V9.2H9V11.5H13.8V13.2C9.5 13.4 6.5 14.3 6.5 15.3C6.5 16.3 9.5 17.2 13.8 17.4V24.3H18.2V17.4C22.5 17.2 25.5 16.3 25.5 15.3C25.5 14.3 22.5 13.4 18.2 13.2ZM18.2 16.3V15.2C21.8 15 24.5 14.4 24.5 13.7C24.5 13 21.8 12.4 18.2 12.2V14.3C17.3 14.3 15.7 14.3 14.8 14.3V12.2C11.2 12.4 8.5 13 8.5 13.7C8.5 14.4 11.2 15 14.8 15.2V16.3C10.7 16.1 7.7 15.2 7.7 14.2C7.7 13.1 10.7 12.3 14.8 12.1V6.5H21.2V12.1C25.3 12.3 28.3 13.1 28.3 14.2C28.3 15.2 25.3 16.1 21.2 16.3Z" fill="white" />
    </svg>
  );
}

export function UsdcIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#2775CA" />
      <path d="M16 6.8C10.9 6.8 6.8 10.9 6.8 16C6.8 21.1 10.9 25.2 16 25.2C21.1 25.2 25.2 21.1 25.2 16C25.2 10.9 21.1 6.8 16 6.8ZM17.2 21.8V23.2H14.8V21.8C12.8 21.6 11.6 20.6 11.4 19.1L13.5 18.2C13.7 19.1 14.4 19.7 15.6 19.8C16.7 19.9 17.5 19.4 17.5 18.5C17.5 17.7 16.8 17.2 15.2 16.9C13 16.5 11.7 15.7 11.7 14C11.7 12.4 12.9 11.4 14.8 11.2V9.8H17.2V11.2C18.8 11.5 19.9 12.3 20.3 13.6L18.2 14.4C18 13.6 17.3 13.2 16.3 13.1C15.2 13 14.4 13.5 14.4 14.2C14.4 14.9 15 15.3 16.5 15.6C18.9 16.1 20.3 16.8 20.3 18.6C20.3 20.4 19 21.5 17.2 21.8Z" fill="white" />
    </svg>
  );
}

export function BkgtIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="url(#bkgt_gold_glow)" />
      <circle cx="16" cy="16" r="14" stroke="#FFE7A3" strokeWidth="1" strokeDasharray="2 2" fill="none" />
      <path d="M16 6.5L22.5 11.2V20.8L16 25.5L9.5 20.8V11.2L16 6.5Z" stroke="#FFF" strokeWidth="1.5" fill="none" />
      <path d="M16 9.8L20.2 12.8V19.2L16 22.2L11.8 19.2V12.8L16 9.8Z" fill="#FFF" fillOpacity="0.95" />
      <defs>
        <linearGradient id="bkgt_gold_glow" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F6D993" />
          <stop offset="0.45" stopColor="#C8973A" />
          <stop offset="1" stopColor="#7E5618" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function TokenLogo({ symbol, size = 20 }: { symbol: string; size?: number }) {
  switch (symbol.toUpperCase()) {
    case 'ETH':
      return <EthIcon size={size} />;
    case 'BNB':
      return <BnbIcon size={size} />;
    case 'AVAX':
      return <AvaxIcon size={size} />;
    case 'USDT':
      return <UsdtIcon size={size} />;
    case 'USDC':
      return <UsdcIcon size={size} />;
    case 'BKGT':
    case 'BKG':
      return <BkgtIcon size={size} />;
    default:
      return <span style={{ fontSize: size }}>🪙</span>;
  }
}
