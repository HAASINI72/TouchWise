import React from 'react';

interface TouchWiseLogoProps {
  className?: string;
  size?: number | string;
  color?: string;
}

export const TouchWiseLogo: React.FC<TouchWiseLogoProps> = ({
  className = "w-6 h-6",
  size,
  color,
}) => {
  const style = size ? { width: size, height: size } : undefined;

  return (
    <svg
      viewBox="0 0 100 100"
      className={`inline-block shrink-0 ${className}`}
      style={style}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="TouchWise Logo"
    >
      {/* Upper Signal Arc */}
      <path
        d="M 37 13 C 41 8, 59 8, 63 13"
        fill="none"
        stroke={color || "currentColor"}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Lower Signal Arc */}
      <path
        d="M 43 18 C 46 14, 54 14, 57 18"
        fill="none"
        stroke={color || "currentColor"}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Smartphone Body Outline */}
      <rect
        x="41"
        y="24"
        width="18"
        height="33"
        rx="3.5"
        fill="none"
        stroke={color || "currentColor"}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Smartphone Top Earpiece / Speaker */}
      <line
        x1="47"
        y1="28"
        x2="53"
        y2="28"
        stroke={color || "currentColor"}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Smartphone Bottom Home Bar */}
      <line
        x1="47"
        y1="52"
        x2="53"
        y2="52"
        stroke={color || "currentColor"}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Cradling Hand Silhouette */}
      <path
        d="M 12 73 C 20 87, 36 89, 52 83 C 66 78, 80 67, 88 50 C 90 46, 83 44, 78 50 C 70 59, 61 68, 47 67 C 42 66, 38 62, 28 62 C 20 62, 14 67, 12 73 Z"
        fill={color || "currentColor"}
      />
    </svg>
  );
};

export default TouchWiseLogo;
