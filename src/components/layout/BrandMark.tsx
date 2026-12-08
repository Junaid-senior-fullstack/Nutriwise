import React from 'react';

interface BrandMarkProps {
  onClick?: () => void;
  compact?: boolean;
}

export function BrandMark({ onClick, compact = false }: BrandMarkProps) {
  const content = (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="w-9 h-9 rounded-xl bg-[#059669] dark:bg-emerald-600 flex items-center justify-center shadow-[0_2px_8px_-2px_rgba(5,150,105,0.45)] shrink-0">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M12 3C7.5 3 4 6.8 4 11.4C4 16.5 8.1 20.5 12 21C15.9 20.5 20 16.5 20 11.4C20 6.8 16.5 3 12 3Z"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 8V16M8 12H16"
            stroke="white"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {!compact && (
        <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
          Nutri<span className="text-[#059669] dark:text-emerald-400">Wise</span>
        </span>
      )}
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded-xl cursor-pointer"
        aria-label="NutriWise Overview"
      >
        {content}
      </button>
    );
  }

  return content;
}
