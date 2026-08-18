import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', showText = true }) => {
  const iconSizes = {
    sm: { w: 26, h: 26 },
    md: { w: 32, h: 32 },
    lg: { w: 42, h: 42 },
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  const current = iconSizes[size];

  return (
    <div className="flex items-center gap-2.5 select-none">
      <svg
        width={current.w}
        height={current.h}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 hover:scale-105"
      >
        <rect width="32" height="32" rx="8" fill="#102A43" />
        {/* Left Need node */}
        <circle cx="8.5" cy="16" r="3.5" fill="#FFFFFF" />
        {/* Right Skill node */}
        <circle cx="23.5" cy="16" r="3.5" fill="#60A5FA" />
        {/* Connecting bridge arc (Sethu) */}
        <path
          d="M 9.5 14 C 13 8, 19 8, 22.5 14"
          stroke="#38BDF8"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Foundation line */}
        <path
          d="M 7 22 L 25 22"
          stroke="#94A3B8"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="2 2"
        />
      </svg>

      {showText && (
        <div className="flex flex-col">
          <span className={`font-bold tracking-tight text-[#102A43] leading-none ${textSizes[size]}`}>
            Fix <span className="text-[#2563EB]">Right</span>
          </span>
          <span className="text-[10px] tracking-wider uppercase font-semibold text-slate-500 mt-0.5">
            Skill • Need • Bridge
          </span>
        </div>
      )}
    </div>
  );
};
