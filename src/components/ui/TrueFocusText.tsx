// Adapted from React Bits TrueFocus (MIT + Commons Clause) & text-motion-reactbits
import { useEffect, useState } from 'react';

interface TrueFocusTextProps {
  text: string;
  accentColor?: string;
  className?: string;
}

export function TrueFocusText({ text, accentColor = '#fb7185', className = '' }: TrueFocusTextProps) {
  const words = text.split(' ');
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (words.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % words.length);
    }, 950);
    return () => window.clearInterval(id);
  }, [words.length]);

  return (
    <div className={`relative inline-flex flex-wrap items-center justify-center gap-x-[0.28em] gap-y-1 ${className}`}>
      <span className="sr-only">{text}</span>
      {words.map((word, idx) => {
        const isActive = idx === activeIdx;
        return (
          <span
            key={`${word}-${idx}`}
            aria-hidden="true"
            className={`relative inline-block px-1.5 py-0.5 transition-[opacity,filter] duration-300 ${
              isActive ? 'opacity-100 blur-0' : 'opacity-65 blur-[1.2px]'
            }`}
          >
            {word}
            {isActive && (
              <>
                <span
                  className="pointer-events-none absolute -top-1 -left-1 h-2.5 w-2.5 border-t-2 border-l-2 rounded-tl-xs"
                  style={{ borderColor: accentColor }}
                />
                <span
                  className="pointer-events-none absolute -top-1 -right-1 h-2.5 w-2.5 border-t-2 border-r-2 rounded-tr-xs"
                  style={{ borderColor: accentColor }}
                />
                <span
                  className="pointer-events-none absolute -bottom-1 -left-1 h-2.5 w-2.5 border-b-2 border-l-2 rounded-bl-xs"
                  style={{ borderColor: accentColor }}
                />
                <span
                  className="pointer-events-none absolute -bottom-1 -right-1 h-2.5 w-2.5 border-b-2 border-r-2 rounded-br-xs"
                  style={{ borderColor: accentColor }}
                />
              </>
            )}
          </span>
        );
      })}
    </div>
  );
}
