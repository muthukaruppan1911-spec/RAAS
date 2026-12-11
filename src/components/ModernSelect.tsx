import React, { useEffect, useRef, useState } from 'react';

export interface ModernSelectOption {
  value: string;
  label: string;
  hint?: string;
  icon?: string;
}

interface ModernSelectProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: ModernSelectOption[];
  placeholder?: string;
  darkSurface?: boolean;
  className?: string;
}

/**
 * Rich, accessible custom dropdown menu replacing default browser <select> popups.
 */
export const ModernSelect: React.FC<ModernSelectProps> = ({
  label,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  darkSurface = false,
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const triggerBase = darkSurface
    ? 'bg-white/10 hover:bg-white/15 border-white/25 text-white'
    : 'bg-white dark:bg-dark-surface-container-high border-[#d9d9d9] dark:border-dark-outline-variant text-[#111827] dark:text-dark-on-surface hover:border-[#1f7cff]';

  return (
    <div ref={containerRef} className={`relative flex flex-col gap-1.5 ${className}`}>
      {label && (
        <span
          className={`font-label text-[13px] ${
            darkSurface ? 'text-white/90' : 'text-[#374151] dark:text-dark-on-surface'
          }`}
        >
          {label}
        </span>
      )}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full px-3.5 py-2.5 rounded-lg border text-left flex items-center justify-between gap-2.5 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#1f7cff]/35 ${triggerBase} ${
          open ? 'border-[#1f7cff] ring-2 ring-[#1f7cff]/25' : ''
        }`}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          {selected?.icon && (
            <span
              className={`material-symbols-outlined text-[18px] shrink-0 ${
                darkSurface ? 'text-[#9cc4ff]' : 'text-[#1f7cff] dark:text-dark-secondary'
              }`}
              aria-hidden="true"
            >
              {selected.icon}
            </span>
          )}
          <span className="font-body text-[14px] truncate">
            {selected ? selected.label : placeholder}
          </span>
        </span>
        <span
          className={`material-symbols-outlined text-[20px] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#1f7cff]' : darkSurface ? 'text-white/75' : 'text-[#7a8192]'
          }`}
          aria-hidden="true"
        >
          expand_more
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-xl bg-white dark:bg-[#111926] border border-[#e5e7eb] dark:border-dark-outline-variant shadow-[0_18px_48px_rgba(10,25,55,0.22)] p-1.5 max-h-72 overflow-y-auto animate-enter"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full px-3 py-2.5 rounded-lg text-left flex items-start justify-between gap-3 transition-colors ${
                    isSelected
                      ? 'bg-[#eef5ff] dark:bg-[#1a2b44] text-[#1f7cff] dark:text-[#78b4ff]'
                      : 'text-[#111827] dark:text-dark-on-surface hover:bg-[#f5f7fa] dark:hover:bg-dark-surface-container-high'
                  }`}
                >
                  <span className="flex items-start gap-2.5 min-w-0">
                    {opt.icon && (
                      <span
                        className={`material-symbols-outlined text-[18px] mt-0.5 shrink-0 ${
                          isSelected ? 'text-[#1f7cff]' : 'text-[#7a8192]'
                        }`}
                        aria-hidden="true"
                      >
                        {opt.icon}
                      </span>
                    )}
                    <span className="flex flex-col min-w-0">
                      <span className="font-label text-[14px] leading-snug">{opt.label}</span>
                      {opt.hint && (
                        <span className="font-body text-[12px] text-[#6b7280] dark:text-dark-on-surface-variant leading-snug mt-0.5">
                          {opt.hint}
                        </span>
                      )}
                    </span>
                  </span>
                  {isSelected && (
                    <span
                      className="material-symbols-outlined text-[18px] text-[#1f7cff] shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
