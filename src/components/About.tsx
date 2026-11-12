import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { about } from '../content/data';
import { Reveal } from './Reveal';

function Word({ word, i, n, progress, reduced }: { word: string; i: number; n: number; progress: MotionValue<number>; reduced: boolean }) {
  const start = i / n;
  const end = Math.min(start + 1.6 / n, 1);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  return (
    <motion.span style={{ opacity: reduced ? 1 : opacity }} className="about__word">
      {word}{' '}
    </motion.span>
  );
}

/** A statement whose words brighten as the reader scrolls through it. */
function ScrollStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className="about__statement">
      {words.map((w, i) => (
        <Word key={i} word={w} i={i} n={words.length} progress={scrollYProgress} reduced={reduced} />
      ))}
    </p>
  );
}

export function About() {
  const [first, ...rest] = about.paragraphs;
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">01 · About</p>
          </Reveal>
          <h2 id="about-title" className="sr-only">
            About me
          </h2>
        </div>

        <div className="about__grid">
          <div className="about__main">
            <ScrollStatement text={first} />
            <div className="about__rest">
              {rest.map((p, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <aside className="about__side" aria-label="Quick facts">
            <Reveal className="card glass">
              <dl className="facts">
                {about.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="mono">{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.08} className="card glass">
              <h3 className="mono card__title">Languages</h3>
              <ul className="langs">
                {about.languages.map((l) => (
                  <li key={l.name}>
                    <span>{l.name}</span>
                    <span className="dim">{l.level}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.16} className="card glass">
              <h3 className="mono card__title">Core strengths</h3>
              <ul className="strengths">
                {about.strengths.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
}
