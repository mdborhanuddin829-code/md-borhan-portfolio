import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

interface Sensor {
  id: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  start: number;
  color: string;
  digits: number;
}

const sensors: Sensor[] = [
  { id: 'temp', label: 'Temperature', unit: '°C', min: 18, max: 30, step: 0.35, start: 24, color: '#7BE0A6', digits: 1 },
  { id: 'hum', label: 'Humidity', unit: '%', min: 40, max: 85, step: 1.6, start: 62, color: '#52D6E0', digits: 0 },
  { id: 'soil', label: 'Soil moisture', unit: '%', min: 20, max: 65, step: 1.3, start: 42, color: '#7BE0A6', digits: 0 },
  { id: 'light', label: 'Light', unit: 'lux', min: 200, max: 900, step: 28, start: 520, color: '#52D6E0', digits: 0 },
];

const POINTS = 28;

// Small deterministic random generator so the illustration looks the same on every visit.
function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seedSeries(s: Sensor, rand: () => number) {
  const out = [s.start];
  for (let i = 1; i < POINTS; i++) {
    const next = out[i - 1] + (rand() - 0.5) * 2 * s.step;
    out.push(Math.min(s.max, Math.max(s.min, next)));
  }
  return out;
}

/** Illustrative sensor tiles. Every value here is simulated and labelled as such. */
export function SensorPanel() {
  const reduced = useReducedMotion();
  const randRef = useRef(mulberry32(20270611));
  const [series, setSeries] = useState<number[][]>(() => {
    const r = mulberry32(20270610);
    return sensors.map((s) => seedSeries(s, r));
  });
  const [running, setRunning] = useState(true);
  const [visible, setVisible] = useState(false);
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const active = running && visible && !reduced;
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      setSeries((prev) =>
        prev.map((arr, i) => {
          const s = sensors[i];
          const next = Math.min(s.max, Math.max(s.min, arr[arr.length - 1] + (randRef.current() - 0.5) * 2 * s.step));
          return [...arr.slice(1), next];
        }),
      );
    }, 1300);
    return () => window.clearInterval(id);
  }, [active]);

  return (
    <div ref={host} className="sensors">
      <div className="sensors__head">
        <span className="mono sensors__title">Greenhouse monitoring · concept visual</span>
        <button type="button" className="sensors__toggle mono" onClick={() => setRunning((r) => !r)} aria-pressed={!running} disabled={reduced ?? false}>
          {reduced ? 'Motion off' : running ? 'Pause' : 'Resume'}
        </button>
      </div>
      <p className="sensors__warn" role="note">
        Illustrative concept. All values are simulated and are not live measurements.
      </p>
      <div className="sensors__grid">
        {sensors.map((s, i) => {
          const data = series[i];
          const span = s.max - s.min;
          const pts = data.map((v, k) => `${(k / (POINTS - 1)) * 120},${40 - ((v - s.min) / span) * 36}`).join(' ');
          const current = data[data.length - 1];
          return (
            <div key={s.id} className="sensor" style={{ ['--c' as string]: s.color }}>
              <span className="sensor__label">{s.label}</span>
              <svg viewBox="0 0 120 44" preserveAspectRatio="none" aria-hidden="true">
                <polyline points={pts} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              </svg>
              <span className="sensor__value mono">
                {current.toFixed(s.digits)} {s.unit} <em>simulated</em>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
