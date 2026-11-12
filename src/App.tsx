import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { About } from './components/About';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { Cursor } from './components/Cursor';
import { BackToTop, Footer } from './components/Footer';
import { GithubActivity } from './components/GithubActivity';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { Lab } from './components/Lab';
import { Loader } from './components/Loader';
import { Nav } from './components/Nav';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { SmoothScroll } from './components/SmoothScroll';
import { useTheme } from './hooks/useTheme';
import { lockScroll } from './lib/scroll';

const SEEN_KEY = 'mb-intro-seen';

function introAlreadySeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const { theme, toggle } = useTheme();
  const [loading, setLoading] = useState(() => !introAlreadySeen());

  useEffect(() => {
    if (loading) lockScroll(true);
    return () => {
      if (loading) lockScroll(false);
    };
  }, [loading]);

  const done = useCallback(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, []);

  // If the page opened on a section link (e.g. /#lab), scroll there once the intro is over.
  useEffect(() => {
    if (loading) return;
    const id = window.location.hash.slice(1);
    if (id) window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 50);
  }, [loading]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SmoothScroll />
      <Cursor />
      <AnimatePresence>{loading && <Loader onDone={done} />}</AnimatePresence>

      <Nav theme={theme} onToggleTheme={toggle} />
      <main id="main" tabIndex={-1}>
        <Hero ready={!loading} />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Certificates />
        <GithubActivity />
        <Lab />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
