// Kinetic text patterns adapted from React Bits / 21st.dev (MIT + Commons Clause)
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { TextEffect } from '../data/pranks';

interface KineticTextProps {
  text: string;
  effect: TextEffect;
  className?: string;
  style?: React.CSSProperties;
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%&';

export function KineticText({ text, effect, className = '', style }: KineticTextProps) {
  const visualRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = visualRef.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      el.textContent = text;
      return;
    }

    const ctx = gsap.context(() => {
      if (effect === 'stretch-rise') {
        const words = text.split(' ');
        el.innerHTML = words
          .map(
            (w) =>
              `<span class="inline-block overflow-hidden align-bottom mr-[0.26em]"><span class="kw inline-block will-change-transform">${w}</span></span>`
          )
          .join('');
        gsap.fromTo(
          el.querySelectorAll('.kw'),
          { yPercent: 115, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.72, stagger: 0.055, ease: 'power4.out' }
        );
      } else if (effect === 'type') {
        const words = text.split(' ');
        el.innerHTML = words
          .map(
            (w) =>
              `<span class="inline-block whitespace-nowrap mr-[0.26em]">${Array.from(w)
                .map((c) => `<span class="kc opacity-0">${c}</span>`)
                .join('')}</span>`
          )
          .join('');
        gsap.to(el.querySelectorAll('.kc'), {
          opacity: 1,
          duration: 0.02,
          stagger: 0.04,
          ease: 'none',
        });
      } else if (effect === 'scramble') {
        const target = Array.from(text);
        const state = { progress: 0 };
        gsap.to(state, {
          progress: 1,
          duration: 0.9,
          ease: 'power2.out',
          onUpdate: () => {
            const revealed = Math.floor(state.progress * target.length);
            el.textContent = target
              .map((ch, idx) => {
                if (ch === ' ') return ' ';
                if (idx < revealed) return ch;
                return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
              })
              .join('');
          },
          onComplete: () => {
            el.textContent = text;
          },
        });
      } else if (effect === 'slam') {
        el.textContent = text;
        gsap.fromTo(
          el,
          { scale: 1.48, opacity: 0, filter: 'blur(6px)' },
          { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: 'back.out(1.7)' }
        );
      } else {
        // focus-brackets
        el.textContent = text;
        gsap.fromTo(
          el,
          { opacity: 0, letterSpacing: '0.18em' },
          { opacity: 1, letterSpacing: '0.01em', duration: 0.65, ease: 'power3.out' }
        );
      }
    }, el);

    return () => {
      ctx.revert();
    };
  }, [text, effect]);

  return (
    <div className={`relative ${className}`} style={style}>
      <span className="sr-only">{text}</span>
      <div ref={visualRef} aria-hidden="true" className="leading-[1.04] tracking-tight">
        {text}
      </div>
    </div>
  );
}
