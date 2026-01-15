
import React from 'react';

const Pointer: React.FC = () => {
  return (
    <div 
        className="absolute top-0 left-1/2 z-20" 
        style={{ 
            transform: 'translateX(-50%)', 
            top: '-5px',
        }}
    >
      <svg width="40" height="50" viewBox="0 0 40 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pointerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{stopColor: '#f87171', stopOpacity: 1}} />
            <stop offset="50%" style={{stopColor: '#dc2626', stopOpacity: 1}} />
            <stop offset="100%" style={{stopColor: '#b91c1c', stopOpacity: 1}} />
          </linearGradient>
        </defs>
        <path d="M20 50 L0 0 L40 0 Z" fill="url(#pointerGradient)"/>
        <path d="M20 50 L0 0 L40 0 Z" stroke="#9CA3AF" strokeWidth="2" />
        {/* Silver pin in the middle */}
        <circle cx="20" cy="10" r="4" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="1.5" />
      </svg>
    </div>
  );
};

export default Pointer;
