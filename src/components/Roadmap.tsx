import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { lab } from '../content/data';

const tone = (status: string) => (status === 'Underway' ? 'is-underway' : status === 'Exploring' ? 'is-exploring' : 'is-planned');

/** Five-stage roadmap. Arrow keys move between stages; no progress percentages are shown. */
export function Roadmap() {
  const reduced = useReducedMotion();
  const [sel, setSel] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = lab.roadmap[sel];

  const onKey = (e: React.KeyboardEvent) => {
    const last = lab.roadmap.length - 1;
    let next = sel;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = sel === last ? 0 : sel + 1;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = sel === 0 ? last : sel - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    else return;
    e.preventDefault();
    setSel(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="roadmap">
      <div className="roadmap__track" role="tablist" aria-label="Career roadmap stages" onKeyDown={onKey}>
        <div className="roadmap__line" aria-hidden="true">
          <motion.span
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
          />
        </div>
        {lab.roadmap.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`stage-tab-${s.id}`}
            aria-selected={sel === i}
            aria-controls="stage-panel"
            tabIndex={sel === i ? 0 : -1}
            className={`stage ${sel === i ? 'is-on' : ''} ${tone(s.status)}`}
            onClick={() => setSel(i)}
          >
            <span className="stage__node" aria-hidden="true" />
            <span className="stage__num mono">
              Stage {s.id} · {s.status}
            </span>
            <span className="stage__title">{s.title}</span>
          </button>
        ))}
      </div>

      <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${stage.id}`} className="roadmap__panel" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={stage.id}
            className="roadmap__detail"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <h3>{stage.title}</h3>
              <p>{stage.body}</p>
            </div>
            <div>
              <span className="mono dim">Relevant technologies</span>
              <ul className="badges">
                {stage.tech.map((t) => (
                  <li key={t} className="chip chip--lab">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
