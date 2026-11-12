import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { person } from '../content/data';

const MIN_MS = 1100;

/** Short branded loading screen: animated initials and a progress bar. Skipped on repeat visits. */
export function Loader({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduced) {
      onDone();
      return;
    }
    let raf = 0;
    let finished = false;
    const start = performance.now();
    const fontsReady = (document as Document & { fonts?: { ready: Promise<unknown> } }).fonts?.ready ?? Promise.resolve();
    let fontsDone = false;
    fontsReady.then(() => (fontsDone = true)).catch(() => (fontsDone = true));
    // Never wait more than 2.5s for fonts.
    const cap = window.setTimeout(() => (fontsDone = true), 2500);

    const tick = (now: number) => {
      const t = Math.min((now - start) / MIN_MS, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      // Hold at 96% until fonts are ready so the hero never jumps.
      const value = fontsDone ? eased * 100 : Math.min(eased * 100, 96);
      setProgress(value);
      if (value >= 100 && !finished) {
        finished = true;
        window.setTimeout(onDone, 220);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(cap);
    };
  }, [onDone, reduced]);

  return (
    <motion.div
      className="loader"
      role="status"
      aria-label="Loading portfolio"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="loader__grid" aria-hidden="true" />
      <div className="loader__mark" aria-hidden="true">
        {person.initials.split('').map((c, i) => (
          <span key={i} className="loader__mask">
            <motion.span
              className="loader__char"
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {c}
            </motion.span>
          </span>
        ))}
      </div>
      <div className="loader__meta" aria-hidden="true">
        <div className="loader__bar">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <span className="loader__count mono">{String(Math.round(progress)).padStart(3, '0')}</span>
      </div>
    </motion.div>
  );
}
