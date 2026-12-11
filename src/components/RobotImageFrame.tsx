import React from 'react';

interface RobotImageFrameProps {
  src: string;
  alt: string;
  isCutout?: boolean;
  className?: string;
}

/**
 * Renders hardware product photos uniformly: transparent PNG cutouts sit centered
 * over a cool sky-blue studio backdrop in Light Mode or obsidian studio in Dark Mode,
 * while full-scene images cover the frame.
 */
export const RobotImageFrame: React.FC<RobotImageFrameProps> = ({
  src,
  alt,
  isCutout,
  className = 'w-full h-44',
}) => {
  const autoCutout = isCutout ?? src.toLowerCase().endsWith('.png');

  if (autoCutout) {
    return (
      <div
        className={`relative overflow-hidden flex items-center justify-center bg-gradient-to-b from-[#6f9dd6] via-[#9ab9e4] to-[#7c9fc9] dark:from-[#16212e] dark:via-[#111923] dark:to-[#0d131b] p-3 ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#32588c]/45 dark:from-black/50 to-transparent"
        />
        <img src={src} alt={alt} className="relative z-10 max-h-full max-w-full object-contain drop-shadow-lg" />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#82a8d8] dark:bg-dark-surface-container-lowest ${className}`}>
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    </div>
  );
};
