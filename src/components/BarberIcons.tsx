import React from 'react';
import type { ServiceIconType } from '../types';

interface IconProps {
  className?: string;
}

export const BrandCrestIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 2L28 9V23L16 30L4 23V9L16 2Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M11 21L21 11M21 21L11 11"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="16" cy="16" r="1.5" fill="currentColor" />
  </svg>
);

export const ScissorsMinimalIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="6" cy="6" r="2.75" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="6" cy="18" r="2.75" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="M8.1 8.1L20 20M8.1 15.9L20 4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const ClipperMinimalIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="7"
      y="7"
      width="10"
      height="14"
      rx="2.5"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M8 7V4M10.6 7V3.5M13.4 7V3.5M16 7V4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M12 11.5V15.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const RazorMinimalIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 19L15.5 7.5L19.5 11.5L13.5 17.5L4 19Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M15.5 7.5L18.5 4.5C19.3 3.7 20.6 3.7 21.4 4.5C22.2 5.3 22.2 6.6 21.4 7.4L19.5 9.3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path d="M9.5 13.5L13.5 17.5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const ComboMinimalIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 15L14 5L17 8L7 18L4 15Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M12 19H20M14.5 15.5L19.5 20.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="19" cy="5" r="2" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const BladeMinimalIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="3.5"
      y="7.5"
      width="17"
      height="9"
      rx="1.2"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M7 12H17M12 10V14"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M3.5 10.5H5.2V13.5H3.5M20.5 10.5H18.8V13.5H20.5"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

export const WhatsAppIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20.5 11.7C20.5 16.4 16.7 20.2 12 20.2C10.5 20.2 9.1 19.8 7.8 19.1L3.5 20.3L4.7 16.2C3.9 14.9 3.5 13.3 3.5 11.7C3.5 7 7.3 3.2 12 3.2C16.7 3.2 20.5 7 20.5 11.7Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M9.4 8.9C9.1 8.9 8.8 9.1 8.7 9.4C8.4 10 8.5 11.1 9.4 12.4C10.3 13.7 11.5 14.7 13.1 15.3C14.1 15.7 14.8 15.4 15.2 14.9C15.5 14.5 15.6 14 15.4 13.8L14.2 13.2C14 13.1 13.7 13.2 13.5 13.4L13 13.9C12.8 14 12.6 14 12.4 13.9C11.8 13.6 11 12.9 10.5 12.1C10.4 11.9 10.4 11.7 10.6 11.5L11 11C11.2 10.8 11.2 10.5 11.1 10.3L10.5 9.1C10.4 8.9 10.1 8.9 9.8 8.9H9.4Z"
      fill="currentColor"
    />
  </svg>
);

export const ServiceIcon: React.FC<{ type: ServiceIconType; className?: string }> = ({
  type,
  className,
}) => {
  switch (type) {
    case 'scissors':
      return <ScissorsMinimalIcon className={className} />;
    case 'clipper':
      return <ClipperMinimalIcon className={className} />;
    case 'combo':
      return <ComboMinimalIcon className={className} />;
    case 'razor':
      return <RazorMinimalIcon className={className} />;
    case 'blade':
      return <BladeMinimalIcon className={className} />;
  }
};
