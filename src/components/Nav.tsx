import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { nav, person } from '../content/data';
import { useActiveSection } from '../hooks/useActiveSection';
import { lockScroll, scrollToId, scrollToTop } from '../lib/scroll';
import { Close, Download, Menu, Moon, Sun } from './Icons';
import { Magnetic } from './Magnetic';
import type { Theme } from '../hooks/useTheme';

const ids = nav.map((n) => n.id);

export function Nav({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const toggleBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lockScroll(false);
      toggleBtn.current?.focus();
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // Let the menu close (and scroll unlock) before scrolling.
    window.setTimeout(() => scrollToId(id), open ? 60 : 0);
  };

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="nav__pill">
          <a
            href="#top"
            className="nav__brand"
            aria-label={`${person.name}, back to top`}
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
          >
            <span className="nav__logo">MB</span>
            <span className="nav__name">{person.name}</span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} className={active === n.id ? 'is-active' : ''} aria-current={active === n.id ? 'true' : undefined}>
                {'lab' in n && n.lab && <span className="nav__dot" aria-hidden="true" />}
                {n.label}
                {active === n.id && <motion.span layoutId="nav-active" className="nav__indicator" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <button type="button" className="icon-btn" onClick={onToggleTheme} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
              {theme === 'dark' ? <Sun /> : <Moon />}
            </button>
            <span className="nav__cv">
              <Magnetic strength={0.2}>
                <a className="btn btn--primary btn--sm" href={person.cv} download>
                  <Download /> CV
                </a>
              </Magnetic>
            </span>
            <button ref={toggleBtn} type="button" className="icon-btn nav__burger" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
              <Menu />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at calc(100% - 44px) 44px)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="sheet__top">
              <span className="nav__logo">MB</span>
              <button type="button" className="icon-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
                <Close />
              </button>
            </div>
            <ul className="sheet__links">
              {nav.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                  <a ref={i === 0 ? firstLink : undefined} href={`#${n.id}`} onClick={go(n.id)}>
                    <span className="mono sheet__num">{String(i + 1).padStart(2, '0')}</span>
                    {n.label}
                    {'lab' in n && n.lab && <span className="nav__dot" aria-hidden="true" />}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="sheet__bottom">
              <a className="btn btn--primary" href={person.cv} download>
                <Download /> Download CV
              </a>
              <div className="sheet__social">
                <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
                <a href={person.github} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
