import React from 'react';

export default function IkritLogo({ variant = 'dark', className = '', height = 36 }) {
  const isLight = variant === 'light';
  const textColor = isLight ? '#131313' : '#FFFFFF';
  const subtextColor = isLight ? '#353534' : '#E5E2E1';

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      <svg 
        viewBox="0 0 250 82" 
        style={{ height: `${height}px`, width: 'auto' }} 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* First 'i' with RED square dot */}
        <rect x="0" y="10" width="14" height="14" fill="#E52320"/>
        <rect x="0" y="30" width="14" height="38" fill={textColor}/>
        
        {/* 'K' */}
        <path d="M24 10H38V36L57 10H74L51 39L76 68H58L38 43V68H24V10Z" fill={textColor}/>
        
        {/* 'R' */}
        <path d="M84 10H109C118 10 125 15 125 24C125 31 120 37 112 39L127 68H111L97 41H97V68H84V10ZM97 21V31H107C111 31 114 29 114 26C114 23 111 21 107 21H97Z" fill={textColor}/>
        
        {/* Second 'i' with YELLOW square dot */}
        <rect x="135" y="10" width="14" height="14" fill="#F9B700"/>
        <rect x="135" y="30" width="14" height="38" fill={textColor}/>
        
        {/* 'T' */}
        <path d="M157 10H198V21H184V68H171V21H157V10Z" fill={textColor}/>
        
        {/* Subtitle: FURNITURE HARDWARE */}
        <text 
          x="0" 
          y="80" 
          fontFamily="'Inter', 'Plus Jakarta Sans', sans-serif" 
          fontSize="10" 
          fontWeight="700" 
          letterSpacing="2.8" 
          fill={subtextColor}
        >
          FURNITURE HARDWARE
        </text>
      </svg>
    </div>
  );
}
