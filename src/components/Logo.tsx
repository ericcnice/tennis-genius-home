import React from 'react';

interface LogoProps {
  variant?: 'vertical' | 'horizontal' | 'icon' | 'court-only';
  className?: string;
  themeColor?: string; // Optional custom color instead of black #000000 or #222222
  strokeWidth?: number;
}

export const TennisGeniusLogo: React.FC<LogoProps> = ({
  variant = 'horizontal',
  className = 'h-10AndUp',
  themeColor = '#000000',
  strokeWidth = 14,
}) => {
  // Classic style uses condensed uppercase lettering
  const textClass = "font-display font-extrabold tracking-widest text-[#222222] uppercase select-none";

  if (variant === 'icon') {
    return (
      <svg
        viewBox="0 0 200 200"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Rounded square container like App Icon */}
        <rect width="200" height="200" rx="44" fill={themeColor} />
        {/* White court outline inside */}
        <rect
          x="45"
          y="35"
          width="110"
          height="130"
          rx="2"
          stroke="#FFFFFF"
          strokeWidth="11"
        />
        {/* Top horizontal divider */}
        <line
          x1="45"
          y1="65"
          x2="155"
          y2="65"
          stroke="#FFFFFF"
          strokeWidth="11"
        />
        {/* Bottom horizontal divider */}
        <line
          x1="45"
          y1="135"
          x2="155"
          y2="135"
          stroke="#FFFFFF"
          strokeWidth="11"
        />
        {/* Vertical centered line */}
        <line
          x1="100"
          y1="65"
          x2="100"
          y2="135"
          stroke="#FFFFFF"
          strokeWidth="11"
        />
      </svg>
    );
  }

  if (variant === 'court-only') {
    return (
      <svg
        viewBox="0 0 120 160"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="10"
          y="10"
          width="100"
          height="140"
          stroke={themeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Top divider */}
        <line
          x1="10"
          y1="45"
          x2="110"
          y2="45"
          stroke={themeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {/* Bottom divider */}
        <line
          x1="10"
          y1="115"
          x2="110"
          y2="115"
          stroke={themeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {/* Mid-vertical service line */}
        <line
          x1="60"
          y1="45"
          x2="60"
          y2="115"
          stroke={themeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 'vertical') {
    return (
      <div className={`flex flex-col items-center justify-center p-4 border-4 border-black bg-white rounded-none shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${className}`}>
        {/* Logo 1: Vertical rectangular badge with texts inside */}
        <div className="w-full flex justify-center py-4 border-b-4 border-black">
          <span className="text-4xl md:text-5xl font-display font-black tracking-widest text-black uppercase">
            TENNIS
          </span>
        </div>
        
        {/* Middle court logo diagram */}
        <div className="w-full py-10 flex justify-center items-center relative">
          <svg className="h-28 w-24" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Center vertical court boundary */}
            <rect x="5" y="5" width="90" height="110" stroke="black" strokeWidth="6" />
            <line x1="5" y1="35" x2="95" y2="35" stroke="black" strokeWidth="6" />
            <line x1="5" y1="85" x2="95" y2="85" stroke="black" strokeWidth="6" />
            <line x1="50" y1="35" x2="50" y2="85" stroke="black" strokeWidth="6" />
          </svg>
        </div>

        <div className="w-full flex justify-center py-4 border-t-4 border-black">
          <span className="text-4xl md:text-5xl font-display font-black tracking-widest text-black uppercase">
            GENIUS
          </span>
        </div>
      </div>
    );
  }

  // Horizontal variant (default navbar branding, from input_file_1)
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <span className="text-xl md:text-2xl font-display font-black tracking-wider text-black">
        TENNIS
      </span>
      
      {/* Small court icon separating the text */}
      <svg
        viewBox="0 0 100 130"
        className="h-7 md:h-8 inline-block"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="6"
          y="6"
          width="88"
          height="118"
          stroke={themeColor}
          strokeWidth="11"
        />
        <line
          x1="6"
          y1="34"
          x2="94"
          y2="34"
          stroke={themeColor}
          strokeWidth="11"
        />
        <line
          x1="6"
          y1="96"
          x2="94"
          y2="96"
          stroke={themeColor}
          strokeWidth="11"
        />
        <line
          x1="50"
          y1="34"
          x2="50"
          y2="96"
          stroke={themeColor}
          strokeWidth="11"
        />
      </svg>
      
      <span className="text-xl md:text-2xl font-display font-black tracking-wider text-black">
        GENIUS
      </span>
    </div>
  );
};
