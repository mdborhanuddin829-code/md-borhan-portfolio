import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { skillCategories, skillLinks, skills, type SkillCategoryId } from '../content/data';
import { Reveal } from './Reveal';

type CatFilter = SkillCategoryId | 'all';

const centers: Record<SkillCategoryId, { x: number; y: number }> = {
  prog: { x: 180, y: 175 },
  ai: { x: 500, y: 125 },
  mobile: { x: 820, y: 175 },
  data: { x: 280, y: 420 },
  tools: { x: 730, y: 425 },
};
const edgeColors = ['#7FA2FF', '#B69CFF', '#5CC8FF'];
const hub = { x: 500, y: 275 };

interface PlacedSkill {
  id: string;
  name: string;
  glyph: string;
  cat: SkillCategoryId;
  x: number;
  y: number;
}

function layout(): PlacedSkill[] {
  const out: PlacedSkill[] = [];
  (Object.keys(centers) as SkillCategoryId[]).forEach((cat) => {
    const items = skills.filter((s) => s.cat === cat);
    const radius = items.length <= 1 ? 0 : items.length === 2 ? 52 : 74;
    items.forEach((s, i) => {
      const angle = -Math.PI / 2 + (i / items.length) * Math.PI * 2 + (cat === 'tools' ? Math.PI / 4 : 0);
      out.push({ ...s, x: centers[cat].x + Math.cos(angle) * radius, y: centers[cat].y + Math.sin(angle) * radius });
    });
  });
  return out;
}

export function Skills() {
  const reduced = useReducedMotion();
  const [cat, setCat] = useState<CatFilter>('all');
  const [hoverSkill, setHoverSkill] = useState<string | null>(null);
  const [hoverProject, setHoverProject] = useState<string | null>(null);

  const placed = useMemo(layout, []);
  const byId = useMemo(() => Object.fromEntries(placed.map((p) => [p.id, p])), [placed]);

  const edges = useMemo(
    () =>
      skillLinks.flatMap((proj, pi) =>
        proj.skills.slice(0, -1).map((id, i) => {
          const a = byId[id];
          const b = byId[proj.skills[i + 1]];
          const mx = (a.x + b.x) / 2 + (hub.x - (a.x + b.x) / 2) * 0.25;
          const my = (a.y + b.y) / 2 + (hub.y - (a.y + b.y) / 2) * 0.25;
          return { key: `${pi}-${i}`, project: proj.project, color: edgeColors[pi % edgeColors.length], a: a.id, b: b.id, d: `M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}` };
        }),
      ),
    [byId],
  );

  const usedIn = (id: string) => skillLinks.filter((l) => l.skills.includes(id)).map((l) => l.project);
  const focusSkill = hoverSkill;
  const activeProject = hoverProject;

  const nodeOn = (s: PlacedSkill) => {
    if (cat !== 'all' && s.cat !== cat) return false;
    return true;
  };
  const edgeOn = (e: (typeof edges)[number]) => {
    if (activeProject) return e.project === activeProject;
    if (focusSkill) return e.a === focusSkill || e.b === focusSkill;
    return false;
  };
  const nodeHot = (s: PlacedSkill) => {
    if (activeProject) return skillLinks.find((l) => l.project === activeProject)?.skills.includes(s.id) ?? false;
    if (focusSkill) return s.id === focusSkill || edges.some((e) => edgeOn(e) && (e.a === s.id || e.b === s.id));
    return false;
  };

  const focused = focusSkill ? byId[focusSkill] : null;
  const catInfo = cat === 'all' ? null : skillCategories.find((c) => c.id === cat);
  const listSkills = cat === 'all' ? skills : skills.filter((s) => s.cat === cat);

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">02 · Technical skills</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="skills-title" className="h2">
              What I work with.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead">Only tools I have used in my studies and projects. Lines connect skills that were used together in the same project.</p>
          </Reveal>
        </div>

        <Reveal>
          <div className="tabs" role="group" aria-label="Filter skills by category">
            <button type="button" className={`tab ${cat === 'all' ? 'is-on' : ''}`} aria-pressed={cat === 'all'} onClick={() => setCat('all')}>
              All
            </button>
            {skillCategories.map((c) => (
              <button key={c.id} type="button" className={`tab ${cat === c.id ? 'is-on' : ''}`} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="constellation" aria-hidden="true">
          <svg viewBox="0 0 1000 540" role="presentation">
            {skillCategories.map((c) => (
              <text key={c.id} x={centers[c.id].x} y={centers[c.id].y - (c.id === 'tools' ? 120 : 112)} textAnchor="middle" className={`const__label ${cat === 'all' || cat === c.id ? '' : 'is-dim'}`}>
                {c.label.toUpperCase()}
              </text>
            ))}
            {edges.map((e, i) => (
              <motion.path
                key={e.key}
                d={e.d}
                fill="none"
                stroke={e.color}
                strokeWidth={edgeOn(e) ? 2.4 : 1.2}
                strokeLinecap="round"
                style={{ opacity: edgeOn(e) ? 0.95 : 0.3, transition: 'opacity 0.3s, stroke-width 0.3s' }}
                initial={reduced ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 1.4, delay: 0.3 + i * 0.08, ease: 'easeOut' }}
              />
            ))}
            {placed.map((s, i) => {
              const on = nodeOn(s);
              const hot = nodeHot(s);
              return (
                <g
                  key={s.id}
                  className="const__node"
                  tabIndex={on ? 0 : -1}
                  role="button"
                  aria-label={`${s.name}${usedIn(s.id).length ? `, used in ${usedIn(s.id).join(', ')}` : ''}`}
                  style={{ opacity: on ? 1 : 0.22, transition: 'opacity 0.3s' }}
                  onMouseEnter={() => setHoverSkill(s.id)}
                  onMouseLeave={() => setHoverSkill(null)}
                  onFocus={() => setHoverSkill(s.id)}
                  onBlur={() => setHoverSkill(null)}
                >
                  <motion.g
                    initial={reduced ? false : { opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-10%' }}
                    transition={{ duration: 0.6, delay: 0.1 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
                  >
                    <circle cx={s.x} cy={s.y} r={hot ? 34 : 30} className={`const__circle ${hot ? 'is-hot' : ''}`} />
                    <text x={s.x} y={s.y + 5} textAnchor="middle" className="const__glyph">
                      {s.glyph}
                    </text>
                    <text x={s.x} y={s.y + 52} textAnchor="middle" className="const__name">
                      {s.name}
                    </text>
                  </motion.g>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="skills__legend" aria-live="polite">
          <div className="skills__legend-projects" role="group" aria-label="Highlight a project's tools">
            <span className="mono dim">Used together in</span>
            {skillLinks.map((l, i) => (
              <button
                key={l.project}
                type="button"
                className={`pill ${hoverProject === l.project ? 'is-on' : ''}`}
                onMouseEnter={() => setHoverProject(l.project)}
                onMouseLeave={() => setHoverProject(null)}
                onFocus={() => setHoverProject(l.project)}
                onBlur={() => setHoverProject(null)}
              >
                <span className="pill__dot" style={{ background: edgeColors[i % edgeColors.length] }} />
                {l.project}
              </button>
            ))}
          </div>
          <p className="skills__readout">
            {focused
              ? `${focused.name}${usedIn(focused.id).length ? ' · used in ' + usedIn(focused.id).join(', ') : ''}`
              : catInfo
                ? catInfo.blurb
                : 'Hover or focus a skill to see where I used it.'}
          </p>
        </div>

        {/* Readable list: shown on small screens, and kept for assistive tech on large ones. */}
        <ul className="skills__list">
          {listSkills.map((s) => (
            <li key={s.id} className="skilltile">
              <span className="skilltile__glyph mono">{s.glyph}</span>
              <span>
                <span className="skilltile__name">{s.name}</span>
                <span className="skilltile__cat dim">{skillCategories.find((c) => c.id === s.cat)?.label}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
