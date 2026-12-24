import { useEffect, useRef } from 'react';
import { m } from 'framer-motion';

interface MinimalLoaderProps {
  onComplete: () => void;
}

export function MinimalLoader({ onComplete }: MinimalLoaderProps) {
  const percentRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const duration = 3500;
    const startTime = performance.now();
    let rafId = 0;
    let completeTimeout: number | undefined;
    let lastPct = -1;

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(Math.floor((elapsed / duration) * 100), 100);

      if (pct !== lastPct) {
        lastPct = pct;
        if (percentRef.current) {
          percentRef.current.textContent = `${pct.toString().padStart(3, '0')}%`;
        }
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${pct / 100})`;
        }
      }

      if (pct >= 100) {
        completeTimeout = window.setTimeout(() => {
          onComplete();
        }, 300);
        return;
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      if (completeTimeout) clearTimeout(completeTimeout);
    };
  }, [onComplete]);

  return (
    <m.div
      initial={{ y: '0%' }}
      exit={{ y: '-100%' }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 w-full h-full bg-[var(--bg-primary)] z-[9999] flex flex-col items-center justify-center select-none font-mono transition-colors duration-500"
    >
      <div className="flex flex-col items-center gap-4">
        {/* Loader Subtitle */}
        <m.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="text-[9px] md:text-[10px] tracking-[4px] uppercase text-[var(--color-accent)] font-medium transition-colors duration-500"
        >
          Initializing Portfolio
        </m.span>

        {/* Large Playfair Serif Numbers */}
        <div className="relative flex flex-col items-center">
          <span
            ref={percentRef}
            className="text-5xl md:text-7xl font-light text-[var(--color-accent)] tracking-tight font-serif transition-colors duration-500"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            000%
          </span>
          
          {/* Accent-colored expanding timeline line */}
          <div className="w-[120px] h-[1px] bg-[var(--border-color)] mt-4 relative overflow-hidden transition-colors duration-500">
            <div
              ref={barRef}
              className="absolute inset-0 h-full bg-[var(--color-accent)] origin-left transition-transform duration-100 ease-out"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>
    </m.div>
  );
}
