import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import certImage from '../assets/ai-insight-camp-certificate.jpg';
import { certificates } from '../content/data';
import { useDialog } from '../hooks/useDialog';
import { Close } from './Icons';
import { Reveal } from './Reveal';

function Lightbox({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(ref, onClose);
  return (
    <motion.div className="modal modal--light" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        ref={ref}
        className="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="AI Insight Camp certificate"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="icon-btn modal__close" onClick={onClose} aria-label="Close certificate">
          <Close />
        </button>
        <img src={certImage} alt="AI Insight Camp Certificate of Achievement awarded to Uddin Md Borhan, issued by AINATION, Inc." width={1280} height={904} />
      </motion.div>
    </motion.div>
  );
}

export function Certificates() {
  const [open, setOpen] = useState(false);
  const [featured, ...rest] = certificates;

  return (
    <section id="certificates" className="section certs" aria-labelledby="certs-title">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">05 · Certifications</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="certs-title" className="h2">
              Certificates.
            </h2>
          </Reveal>
        </div>

        <div className="certs__grid">
          <Reveal className="cert cert--featured">
            <button type="button" className="cert__img" onClick={() => setOpen(true)} aria-haspopup="dialog">
              <img src={certImage} alt="" width={1280} height={904} loading="lazy" decoding="async" />
              <span className="cert__zoom mono">View full certificate</span>
            </button>
            <div className="cert__text">
              <span className="tag">{featured.note}</span>
              <h3>{featured.title}</h3>
              <p className="dim">Issued by {featured.issuer}</p>
            </div>
          </Reveal>

          <ul className="certs__list">
            {rest.map((c, i) => (
              <Reveal as="li" key={c.id} className="cert cert--simple" delay={0.06 * i}>
                <span className="cert__mark mono" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="cert__text">
                  <h3>{c.title}</h3>
                  <p className="dim">{c.note}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
      <AnimatePresence>{open && <Lightbox onClose={() => setOpen(false)} />}</AnimatePresence>
    </section>
  );
}
