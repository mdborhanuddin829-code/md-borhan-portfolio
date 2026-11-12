import { motion, useReducedMotion, type Variants } from 'motion/react';

interface SplitTextProps {
  text: string;
  /** 'char' reveals letter by letter, 'word' word by word. */
  mode?: 'char' | 'word';
  play?: boolean;
  delay?: number;
  stagger?: number;
  className?: string;
  /** Reveal when scrolled into view instead of when `play` flips. */
  inView?: boolean;
}

const item: Variants = {
  hidden: { y: '115%', rotate: 4 },
  show: (i: number) => ({
    y: '0%',
    rotate: 0,
    transition: { duration: 0.9, delay: i, ease: [0.22, 1, 0.36, 1] },
  }),
};

/** Masked text reveal. The visible pieces are aria-hidden; the whole string is exposed once for screen readers. */
export function SplitText({ text, mode = 'word', play = true, delay = 0, stagger = 0.06, className, inView = false }: SplitTextProps) {
  const reduced = useReducedMotion();
  if (reduced) return <span className={className}>{text}</span>;

  const words = text.split(' ');
  let counter = 0;
  const state = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
    : { initial: 'hidden', animate: play ? 'show' : 'hidden' };

  return (
    <motion.span className={className} aria-label={text} {...state}>
      {words.map((word, wi) => (
        <span key={wi} className="split__word" aria-hidden="true">
          {(mode === 'char' ? word.split('') : [word]).map((piece, ci) => {
            const idx = delay + counter++ * stagger;
            return (
              <span key={ci} className="split__mask">
                <motion.span className="split__piece" variants={item} custom={idx}>
                  {piece}
                </motion.span>
              </span>
            );
          })}
          {wi < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </motion.span>
  );
}
