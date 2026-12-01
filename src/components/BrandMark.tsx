import React from "react";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "h-9 w-9" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#1B3B2B" />
      {/* Highland mountain ridge */}
      <path
        d="M7 28.5L15.5 16.5L21 23.5L26.5 15L33 28.5H7Z"
        stroke="#F8F6F0"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {/* Coffee leaf accent sprouting above the ridge */}
      <path
        d="M21 15.5C21 11.2 24.4 8.5 28.5 8.5C28.5 12.6 25.4 15.5 21 15.5Z"
        fill="#25D366"
      />
      <path
        d="M21 15.5C18.2 14.8 16.4 12.7 16.2 10.2C18.8 10.4 20.6 12.5 21 15.5Z"
        fill="#C8B69E"
      />
    </svg>
  );
}
