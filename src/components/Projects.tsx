import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { projectFilters, projects, type Project } from '../content/data';
import { ArrowUpRight } from './Icons';
import { ProjectArt } from './ProjectArt';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';

type Filter = (typeof projectFilters)[number]['id'];
const spans = [8, 4, 5, 7];

function ProjectCard({ project, index, filtered, onOpen }: { project: Project; index: number; filtered: boolean; onOpen: () => void }) {
  const span = filtered ? 6 : spans[index] ?? 6;
  const featured = !filtered && index === 0;
  const tall = filtered || index < 2;

  return (
    <motion.article
      layout
      className={`pcard ${featured ? 'pcard--featured' : ''} ${tall ? 'pcard--tall' : 'pcard--short'}`}
      style={{ ['--span' as string]: span }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.7, delay: filtered ? 0 : (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--px', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--py', `${e.clientY - r.top}px`);
      }}
    >
      <div className="pcard__border" aria-hidden="true" />
      <div className="pcard__art" aria-hidden="true">
        <ProjectArt slug={project.slug} />
      </div>
      <div className="pcard__body">
        <div className="pcard__top">
          <span className="mono dim">{project.kind}</span>
          <span className={`tag ${project.statusTone === 'progress' ? 'tag--amber' : ''}`}>{project.status}</span>
        </div>
        <h3 className="pcard__title">{project.title}</h3>
        <p className="pcard__summary">{project.summary}</p>
        {featured && <p className="pcard__role">Role: {project.contribution}</p>}
        <ul className="badges pcard__tech" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <span className="pcard__cta" aria-hidden="true">
          Details <ArrowUpRight />
        </span>
      </div>
      <button type="button" className="pcard__open" onClick={onOpen} aria-haspopup="dialog">
        <span className="sr-only">Open details for {project.title}</span>
      </button>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState<Project | null>(null);
  const shown = filter === 'all' ? projects : projects.filter((p) => p.filter === filter);

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head work__head">
          <div className="work__head-text">
            <Reveal>
              <p className="eyebrow">03 · Selected work</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="work-title" className="h2">
                Five projects, five shapes.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="tabs" role="group" aria-label="Filter projects">
              {projectFilters.map((f) => (
                <button key={f.id} type="button" className={`tab ${filter === f.id ? 'is-on' : ''}`} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="work__grid">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} filtered={filter !== 'all'} onOpen={() => setOpen(p)} />
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="work__note dim">Select a project for the full story: the problem, what I built, and what is still planned.</p>
      </div>

      <AnimatePresence>{open && <ProjectModal project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
