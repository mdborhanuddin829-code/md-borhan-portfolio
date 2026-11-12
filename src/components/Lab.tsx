import { lab } from '../content/data';
import { ParticleField } from './ParticleField';
import { Reveal } from './Reveal';
import { Roadmap } from './Roadmap';
import { SensorPanel } from './SensorPanel';
import { SplitText } from './SplitText';

const statusClass = (s: string) => (s === 'Exploring' ? 'is-exploring' : s === 'Planned' ? 'is-planned' : 'is-research');

/** The Future Vision & Innovation Lab: a separate green and cyan greenhouse mood. Everything here is a research interest, not past work. */
export function Lab() {
  return (
    <section id="lab" className="lab" aria-labelledby="lab-title">
      <div className="lab__bg" aria-hidden="true">
        <svg className="lab__veins" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="vein" width="120" height="120" patternUnits="userSpaceOnUse">
              <path d="M0 60 Q30 20 60 60 T120 60M60 0 Q90 30 60 60 T60 120" fill="none" stroke="#7BE0A6" strokeOpacity="0.08" strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width="1200" height="800" fill="url(#vein)" />
        </svg>
        <div className="lab__glow lab__glow--a" />
        <div className="lab__glow lab__glow--b" />
        <ParticleField />
      </div>

      <div className="container lab__inner">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow lab__eyebrow">
              07 · {lab.title}
              <span className="lab__badge">{lab.badge}</span>
            </p>
          </Reveal>
          <h2 id="lab-title" className="h2 lab__title" aria-label={lab.subtitle}>
            <SplitText text="Exploring the intersection of" inView stagger={0.05} />{' '}
            <span className="lab__g">
              <SplitText text="Artificial Intelligence," inView delay={0.25} stagger={0.05} />
            </span>{' '}
            <span className="lab__c">
              <SplitText text="Data," inView delay={0.45} stagger={0.05} />
            </span>{' '}
            <SplitText text="and Smart Agriculture." inView delay={0.55} stagger={0.05} />
          </h2>
        </div>

        <div className="lab__top">
          <Reveal>
            <SensorPanel />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="lab__areas">
              <p className="mono lab__kicker">What I want to explore</p>
              <ul className="lab__chips">
                {lab.areas.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="lab__block">
          <Reveal>
            <p className="mono lab__kicker">Four project concepts · none built yet</p>
          </Reveal>
          <div className="concepts">
            {lab.concepts.map((c, i) => (
              <Reveal key={c.id} as="article" delay={i * 0.07} className="concept">
                <div className="concept__top">
                  <span className="mono dim">{c.num}</span>
                  <span className={`concept__status mono ${statusClass(c.status)}`}>{c.status}</span>
                </div>
                <div className="concept__art" aria-hidden="true" />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <ul className="badges">
                  {c.tech.map((t) => (
                    <li key={t} className="chip chip--lab">
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="lab__block">
          <Reveal>
            <p className="mono lab__kicker">Interactive roadmap · select a stage</p>
          </Reveal>
          <Reveal delay={0.06}>
            <Roadmap />
          </Reveal>
        </div>

        <div className="lab__vision">
          <Reveal>
            <p className="mono lab__kicker">Career vision</p>
            <blockquote className="lab__quote">{lab.vision}</blockquote>
            <p className="lab__tagline">I build with technology today and explore intelligent solutions for tomorrow.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mono lab__kicker">Open to</p>
            <ul className="lab__open">
              {lab.openTo.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
