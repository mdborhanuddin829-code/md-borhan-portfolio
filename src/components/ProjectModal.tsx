import { useRef } from 'react';
import { motion } from 'motion/react';
import type { Project } from '../content/data';
import { useDialog } from '../hooks/useDialog';
import { ArrowUpRight, Close } from './Icons';
import { ProjectArt } from './ProjectArt';

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(ref, onClose);
  const titleId = `pm-title-${project.slug}`;

  return (
    <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={onClose}>
      <motion.div
        ref={ref}
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        <button type="button" className="icon-btn modal__close" onClick={onClose} aria-label="Close project details">
          <Close />
        </button>

        <div className="modal__art">
          <ProjectArt slug={project.slug} />
        </div>

        <div className="modal__body">
          <div className="modal__meta">
            <span className="mono dim">{project.kind}</span>
            <span className={`tag ${project.statusTone === 'progress' ? 'tag--amber' : ''}`}>{project.status}</span>
          </div>
          <h3 id={titleId} className="modal__title">
            {project.title}
          </h3>
          <p className="lead">{project.summary}</p>

          <div className="modal__grid">
            {project.problem && (
              <section>
                <h4 className="mono modal__h">{project.problem.label}</h4>
                <p>{project.problem.text}</p>
              </section>
            )}
            <section>
              <h4 className="mono modal__h">My contribution</h4>
              <p>{project.contribution}</p>
            </section>
            {project.objectives && (
              <section>
                <h4 className="mono modal__h">Objectives</h4>
                <ul className="dots">
                  {project.objectives.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </section>
            )}
            {project.built && (
              <section>
                <h4 className="mono modal__h">What I built</h4>
                <ul className="dots">
                  {project.built.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </section>
            )}
            {project.implemented && (
              <section>
                <h4 className="mono modal__h modal__h--ok">Implemented in the prototype</h4>
                <ul className="dots dots--ok">
                  {project.implemented.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </section>
            )}
            {project.planned && (
              <section>
                <h4 className="mono modal__h modal__h--planned">Planned, not done yet</h4>
                <ul className="dots dots--planned">
                  {project.planned.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <div className="modal__tech">
            <h4 className="mono modal__h">{project.techLabel ?? 'Technologies'}</h4>
            <ul className="badges">
              {project.tech.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="modal__links">
            {project.repo && (
              <a className="btn btn--primary btn--sm" href={project.repo.url} target="_blank" rel="noopener noreferrer">
                {project.repo.label} <ArrowUpRight /> <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            {project.demo && (
              <a className="btn btn--sm" href={project.demo.url} target="_blank" rel="noopener noreferrer">
                {project.demo.label} <ArrowUpRight /> <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            {project.demo && (
              <a className="btn btn--sm" href={project.demo.url} target="_blank" rel="noopener noreferrer">
                {project.demo.label} <ArrowUpRight /> <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
          {project.note && <p className="modal__note dim">{project.note}</p>}
        </div>
      </motion.div>
    </motion.div>
  );
}
