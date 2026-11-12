import { useState, type FormEvent } from 'react';
import { person } from '../content/data';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from './Icons';
import { Magnetic } from './Magnetic';
import { Reveal } from './Reveal';

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopyFailed(true);
    }
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get('name') ?? '').trim();
    const email = String(fd.get('email') ?? '').trim();
    const message = String(fd.get('message') ?? '').trim();
    const next: Errors = {};
    if (name.length < 2) next.name = 'Please enter your name.';
    if (!emailOk(email)) next.email = 'Please enter a valid email address so I can reply.';
    if (message.length < 10) next.message = 'Please write a short message (at least 10 characters).';
    setErrors(next);
    setOpened(false);
    if (Object.keys(next).length) return;

    // No backend yet: hand the message to the visitor's own email app. Nothing is stored or sent from this site.
    const subject = `Portfolio message from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">08 · Contact</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="contact-title" className="h2">
              Let&apos;s build something together.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead">I am open to software engineering and AI internship opportunities, and to conversations about research and collaboration, especially around AI and smart agriculture.</p>
          </Reveal>
        </div>

        <div className="contact__grid">
          <div className="contact__cards">
            <Reveal className="card glass contact__card">
              <Mail width={24} height={24} />
              <div>
                <h3 className="mono card__title">Email</h3>
                <a className="contact__email" href={`mailto:${person.email}`}>
                  {person.email}
                </a>
              </div>
              <button type="button" className="btn btn--sm" onClick={copy}>
                {copied ? <Check /> : <Copy />} {copied ? 'Copied' : 'Copy address'}
              </button>
              <span className="sr-only" role="status">
                {copied ? 'Email address copied' : ''}
              </span>
              {copyFailed && <p className="dim contact__hint">Copying was blocked by your browser. Please select the address above instead.</p>}
            </Reveal>

            <Reveal delay={0.06} className="card glass contact__card">
              <Linkedin width={24} height={24} />
              <div>
                <h3 className="mono card__title">LinkedIn</h3>
                <p className="dim">Connect with me professionally.</p>
              </div>
              <Magnetic>
                <a className="btn btn--sm" href={person.linkedin} target="_blank" rel="noopener noreferrer">
                  Open profile <ArrowUpRight /> <span className="sr-only">(opens in a new tab)</span>
                </a>
              </Magnetic>
            </Reveal>

            <Reveal delay={0.12} className="card glass contact__card">
              <Github width={24} height={24} />
              <div>
                <h3 className="mono card__title">GitHub</h3>
                <p className="dim">Public code and repositories.</p>
              </div>
              <Magnetic>
                <a className="btn btn--sm" href={person.github} target="_blank" rel="noopener noreferrer">
                  Open profile <ArrowUpRight /> <span className="sr-only">(opens in a new tab)</span>
                </a>
              </Magnetic>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <form className="card glass form" onSubmit={submit} noValidate aria-describedby="form-note">
              <h3 className="form__title">Send a message</h3>

              <div className="field">
                <label htmlFor="cf-name">Your name</label>
                <input id="cf-name" name="name" type="text" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'cf-name-err' : undefined} />
                {errors.name && (
                  <p id="cf-name-err" className="field__err" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="field">
                <label htmlFor="cf-email">Your email</label>
                <input id="cf-email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'cf-email-err' : undefined} />
                {errors.email && (
                  <p id="cf-email-err" className="field__err" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
              <div className="field">
                <label htmlFor="cf-message">Message</label>
                <textarea id="cf-message" name="message" rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'cf-message-err' : undefined} />
                {errors.message && (
                  <p id="cf-message-err" className="field__err" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <Magnetic>
                <button type="submit" className="btn btn--primary">
                  Write in my email app <ArrowUpRight />
                </button>
              </Magnetic>

              <p id="form-note" className="form__note dim">
                This opens your own email app with the message ready to send to {person.email}. Nothing is sent or stored by this website.
              </p>
              <p className="form__status" role="status">
                {opened ? `If your email app did not open, write to ${person.email} directly.` : ''}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
