import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { journey } from '../content/data';
import { Reveal } from './Reveal';

const kindLabel = { education: 'Education', experience: 'Experience', program: 'Ambassador program' } as const;

export function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  return (
    <section id="journey" className="section journey" aria-labelledby="journey-title">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">04 · Journey</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="journey-title" className="h2">
              Education and experience.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead">Each entry comes from my CV or an official certificate. The two FAMIGO entries are separate and documented separately.</p>
          </Reveal>
        </div>

        <ol ref={ref} className="timeline">
          <span className="timeline__rail" aria-hidden="true" />
          <motion.span className="timeline__fill" aria-hidden="true" style={{ scaleY: reduced ? 1 : fill }} />
          {journey.map((e, i) => (
            <li key={e.id} className={`tl tl--${e.kind}`}>
              <motion.span
                className="tl__node"
                aria-hidden="true"
                initial={reduced ? false : { scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: '0px 0px -20% 0px' }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              />
              <Reveal className="tl__when" delay={0.05}>
                <span className="mono">{e.when}</span>
              </Reveal>
              <Reveal className="tl__card card glass" delay={0.1 + (i % 2) * 0.04}>
                <div className="tl__top">
                  <span className={`tag ${e.kind === 'program' ? 'tag--amber' : ''}`}>{kindLabel[e.kind]}</span>
                  {e.meta && <span className="mono dim">{e.meta}</span>}
                </div>
                <h3 className="tl__title">{e.title}</h3>
                <p className="tl__org">{e.org}</p>
                <ul className="dots">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {e.footnote && <p className="tl__foot dim">{e.footnote}</p>}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
