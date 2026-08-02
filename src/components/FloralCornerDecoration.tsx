import React from 'react';

export const FloralCornerTopLeft: React.FC = () => {
  return (
    <div className="absolute top-0 left-0 w-32 h-32 sm:w-44 sm:h-44 pointer-events-none opacity-40 z-0">
      <svg viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Curved Vine Stem */}
        <path
          d="M10 10 C 30 20, 50 15, 75 35 C 90 48, 110 65, 135 70"
          stroke="#8b5a3c"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M10 10 C 20 40, 35 60, 60 85 C 75 100, 95 120, 115 130"
          stroke="#8b5a3c"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* Soft Eucalyptus Leaf Clusters */}
        <ellipse cx="40" cy="22" rx="8" ry="4" transform="rotate(-30 40 22)" fill="#a3b19b" opacity="0.6" />
        <ellipse cx="65" cy="30" rx="9" ry="5" transform="rotate(15 65 30)" fill="#8fa285" opacity="0.65" />
        <ellipse cx="90" cy="50" rx="7" ry="4" transform="rotate(-40 90 50)" fill="#a3b19b" opacity="0.6" />
        <ellipse cx="30" cy="50" rx="9" ry="5" transform="rotate(60 30 50)" fill="#8fa285" opacity="0.6" />
        <ellipse cx="50" cy="72" rx="8" ry="4" transform="rotate(-20 50 72)" fill="#a3b19b" opacity="0.65" />

        {/* Delicate Soft Rose / Jasmine Petals */}
        <g transform="translate(45, 28)">
          <circle cx="0" cy="0" r="6" fill="#e8b4b8" opacity="0.7" />
          <circle cx="4" cy="-2" r="5" fill="#d8969f" opacity="0.6" />
          <circle cx="-3" cy="3" r="5" fill="#b76e79" opacity="0.5" />
          <circle cx="0" cy="0" r="2.5" fill="#f8e7e7" />
        </g>

        <g transform="translate(85, 62)">
          <circle cx="0" cy="0" r="7" fill="#e8b4b8" opacity="0.75" />
          <circle cx="-4" cy="3" r="5" fill="#d8969f" opacity="0.6" />
          <circle cx="3" cy="-3" r="5.5" fill="#b76e79" opacity="0.55" />
          <circle cx="0" cy="0" r="3" fill="#f3e5ab" opacity="0.9" />
        </g>

        <g transform="translate(25, 80)">
          <circle cx="0" cy="0" r="5" fill="#e8b4b8" opacity="0.6" />
          <circle cx="2" cy="2" r="4" fill="#d8969f" opacity="0.5" />
          <circle cx="0" cy="0" r="1.8" fill="#ffffff" />
        </g>
      </svg>
    </div>
  );
};

export const FloralCornerBottomRight: React.FC = () => {
  return (
    <div className="absolute bottom-0 right-0 w-32 h-32 sm:w-44 sm:h-44 pointer-events-none opacity-40 transform rotate-180 z-0">
      <svg viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Curved Vine Stem */}
        <path
          d="M10 10 C 30 20, 50 15, 75 35 C 90 48, 110 65, 135 70"
          stroke="#8b5a3c"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M10 10 C 20 40, 35 60, 60 85 C 75 100, 95 120, 115 130"
          stroke="#8b5a3c"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* Soft Eucalyptus Leaf Clusters */}
        <ellipse cx="40" cy="22" rx="8" ry="4" transform="rotate(-30 40 22)" fill="#a3b19b" opacity="0.6" />
        <ellipse cx="65" cy="30" rx="9" ry="5" transform="rotate(15 65 30)" fill="#8fa285" opacity="0.65" />
        <ellipse cx="90" cy="50" rx="7" ry="4" transform="rotate(-40 90 50)" fill="#a3b19b" opacity="0.6" />
        <ellipse cx="30" cy="50" rx="9" ry="5" transform="rotate(60 30 50)" fill="#8fa285" opacity="0.6" />

        {/* Delicate Soft Rose / Jasmine Petals */}
        <g transform="translate(55, 32)">
          <circle cx="0" cy="0" r="6.5" fill="#e8b4b8" opacity="0.75" />
          <circle cx="3" cy="-2" r="5" fill="#d8969f" opacity="0.6" />
          <circle cx="-3" cy="2" r="4.5" fill="#b76e79" opacity="0.5" />
          <circle cx="0" cy="0" r="2.5" fill="#f8e7e7" />
        </g>

        <g transform="translate(88, 65)">
          <circle cx="0" cy="0" r="6" fill="#e8b4b8" opacity="0.7" />
          <circle cx="0" cy="0" r="2" fill="#d4af37" opacity="0.8" />
        </g>
      </svg>
    </div>
  );
};
