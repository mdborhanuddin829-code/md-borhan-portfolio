import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import portrait from '../assets/portrait.jpg';
import { person } from '../content/data';
import { useFinePointer } from '../hooks/useFinePointer';
import { scrollToId } from '../lib/scroll';
import { ArrowDown, Download, Github, Linkedin } from './Icons';
import { Magnetic } from './Magnetic';
import { SplitText } from './SplitText';

const chips = [
  { label: 'Flutter', cls: 'hero__chip--a', depth: 26 },
  { label: 'TensorFlow', cls: 'hero__chip--b', depth: -34 },
  { label: 'Python', cls: 'hero__chip--c', depth: 40 },
  { label: 'OpenCV', cls: 'hero__chip--d', depth: -22 },
];

export function Hero({ ready }: { ready: boolean }) {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 90, damping: 18 });
  const smy = useSpring(my, { stiffness: 90, damping: 18 });
  const rotateY = useTransform(smx, [-0.5, 0.5], [9, -9]);
  const rotateX = useTransform(smy, [-0.5, 0.5], [-7, 7]);
  const glowX = useTransform(smx, [-0.5, 0.5], ['-12%', '12%']);
  const glowY = useTransform(smy, [-0.5, 0.5], ['-10%', '10%']);

  // Chip parallax values (hooks cannot be called inside a loop callback, so create fixed ones).
  const c0x = useTransform(smx, [-0.5, 0.5], [-chips[0].depth, chips[0].depth]);
  const c1x = useTransform(smx, [-0.5, 0.5], [-chips[1].depth, chips[1].depth]);
  const c2x = useTransform(smx, [-0.5, 0.5], [-chips[2].depth, chips[2].depth]);
  const c3x = useTransform(smx, [-0.5, 0.5], [-chips[3].depth, chips[3].depth]);
  const c0y = useTransform(smy, [-0.5, 0.5], [-chips[0].depth / 2, chips[0].depth / 2]);
  const c1y = useTransform(smy, [-0.5, 0.5], [-chips[1].depth / 2, chips[1].depth / 2]);
  const c2y = useTransform(smy, [-0.5, 0.5], [-chips[2].depth / 2, chips[2].depth / 2]);
  const c3y = useTransform(smy, [-0.5, 0.5], [-chips[3].depth / 2, chips[3].depth / 2]);
  const chipX = [c0x, c1x, c2x, c3x];
  const chipY = [c0y, c1y, c2y, c3y];

  useEffect(() => {
    const el = ref.current;
    if (!el || !fine || reduced) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mx.set((e.clientX - r.left) / r.width - 0.5);
      my.set((e.clientY - r.top) / r.height - 0.5);
    };
    const leave = () => {
      mx.set(0);
      my.set(0);
    };
    el.addEventListener('pointermove', move, { passive: true });
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [fine, reduced, mx, my]);

  const fade = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
        };

  return (
    <section id="top" ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="grid-bg" />
        <motion.div className="hero__light" style={{ x: glowX, y: glowY }} />
        <div className="hero__light hero__light--green" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <motion.p className="eyebrow hero__eyebrow" {...fade(0.1)}>
            Busan, South Korea · Tongmyong University · Expected 2027
          </motion.p>

          <h1 id="hero-title" className="hero__title" aria-label={person.name}>
            <span aria-hidden="true" className="hero__line">
              <SplitText text="MD BORHAN" mode="char" play={ready} delay={0.15} stagger={0.035} />
            </span>
            <span aria-hidden="true" className="hero__line hero__line--accent">
              <SplitText text="UDDIN" mode="char" play={ready} delay={0.45} stagger={0.045} />
            </span>
          </h1>

          <motion.p className="hero__role" {...fade(0.7)}>
            {person.role}
          </motion.p>
          <motion.p className="hero__intro" {...fade(0.82)}>
            {person.heroIntro}
          </motion.p>

          <motion.div className="hero__cta" {...fade(0.95)}>
            <Magnetic>
              <a
                className="btn btn--primary"
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId('work');
                }}
              >
                View Projects <ArrowDown />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn" href={person.cv} download>
                <Download /> Download CV
              </a>
            </Magnetic>
            <Magnetic>
              <a
                className="btn"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId('contact');
                }}
              >
                Contact Me
              </a>
            </Magnetic>
          </motion.div>

          <motion.div className="hero__social" {...fade(1.05)}>
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin /> LinkedIn <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a href={person.github} target="_blank" rel="noopener noreferrer">
              <Github /> GitHub <span className="sr-only">(opens in a new tab)</span>
            </a>
          </motion.div>
        </div>

        <div className="hero__visual">
          <motion.div
            className="hero__portrait"
            style={reduced || !fine ? undefined : { rotateX, rotateY }}
            initial={reduced ? false : { opacity: 0, clipPath: 'inset(100% 0 0 0 round 200px 200px 28px 28px)' }}
            animate={ready ? { opacity: 1, clipPath: 'inset(0% 0 0 0 round 200px 200px 28px 28px)' } : undefined}
            transition={{ duration: 1.3, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero__frame">
              <img src={portrait} alt="Md Borhan Uddin in a navy blazer, smiling" width={400} height={400} fetchPriority="high" decoding="async" />
            </div>
          </motion.div>

          {chips.map((c, i) => (
            <motion.span
              key={c.label}
              className={`hero__chip ${c.cls}`}
              style={reduced || !fine ? undefined : { x: chipX[i], y: chipY[i] }}
              initial={reduced ? false : { opacity: 0, scale: 0.8 }}
              animate={ready ? { opacity: 1, scale: 1 } : undefined}
              transition={{ delay: 1.1 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            >
              <span className="hero__chip-in">{c.label}</span>
            </motion.span>
          ))}
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-line" />
        <span className="mono">Scroll</span>
      </div>
    </section>
  );
}
