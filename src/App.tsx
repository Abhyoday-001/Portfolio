import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Mail, Menu, X } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import { achievements, certificates, experience, projects, skills } from './data';
import './index.css';
import ParticlePortrait from './components/ParticlePortrait';
import { useScrollMotion } from './useScrollMotion';

const nav = [['About', '#whatido'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Achievements', '#awards'], ['Contact', '#contact']];

function RollLink({ href, children, className = '' }: { href: string; children: string; className?: string }) {
  return <a href={href} download={href === "/Ak.pdf" ? "Ak.pdf" : undefined} className={`roll-link ${className}`}><span className="roll-track"><span>{children}</span><span aria-hidden="true">{children}</span></span><ArrowUpRight size={17} aria-hidden="true" /></a>;
}
function Heading({ title, emphasis }: { title: string; emphasis: string }) {
  const words = `${title}${emphasis ? ` ${emphasis}` : ''}`.split(' ');
  return <div className="section-heading"><div className="heading-mask"><h2><span className="sr-only">{words.join(' ')}</span><span className="heading-words" aria-hidden="true">{words.map((word, index) => <span className="heading-word" key={`${word}-${index}`}>{Array.from(word).map((letter, letterIndex) => <span className="letter-mask" key={letterIndex}><span className="heading-letter">{letter}</span></span>)}</span>)}</span></h2></div><span className="heading-rule" aria-hidden="true" /></div>;
}

const aboutText = 'Computer Science undergraduate (CGPA 9.025) at Jain University with demonstrated experience in full stack web development and artificial intelligence. Proficient in building scalable, production-ready applications using React.js, Node.js, Python, and MongoDB. Hands-on experience developing AI-powered solutions leveraging Generative AI, Large Language Models (LLMs), RAG pipelines, and NLP across Healthcare, LegalTech, FinTech, and GovTech domains. Internship experience in mobile application development and software quality assurance.';
const aboutWords = aboutText.split(' ');


function SocialIcon({ kind }: { kind: 'linkedin' | 'github' | 'email' }) {
  if (kind === 'email') return <Mail aria-hidden="true" size={23} strokeWidth={1.8} />;
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="currentColor"><path d={kind === 'linkedin' ? 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.603 0 4.264 2.371 4.264 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' : 'M12 .297a12 12 0 0 0-3.793 23.386c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.729.083-.729 1.205.085 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.304-5.467-1.333-5.467-5.931 0-1.311.469-2.381 1.237-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.323 3.301 1.23a11.52 11.52 0 0 1 6.007 0c2.291-1.553 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.221 0 4.61-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12 12 0 0 0 12 .297z'} /></svg>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [skillCategory, setSkillCategory] = useState('AI/ML');
  const [projectCategory, setProjectCategory] = useState('Full Stack Development');
  const [form, setForm] = useState({ name: '', email: '', systemId: '', number: '', purpose: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [motionOn, setMotionOn] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(preference.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  const animate = motionOn && !reducedMotion;
  useScrollMotion(animate, skillCategory, projectCategory);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus('sending');
    try {
      const response = await fetch('https://formspree.io/f/meernyra', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(form) });
      if (!response.ok) throw new Error();
      setStatus('success'); setForm({ name: '', email: '', systemId: '', number: '', purpose: '' });
    } catch { setStatus('error'); }
  }

  const aiProjects = projects.filter(p => p.category.includes('AI/ML') || p.category.includes('AI/Ops'));
  const shownProjects = projectCategory === 'AI/ML' ? aiProjects : projects.filter(p => !aiProjects.includes(p));

  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="nav-shell"><nav className="glass-nav" aria-label="Main navigation"><a className="brand" href="#home">Abhyoday <em>Kumar</em></a><div className={`nav-links ${menuOpen ? 'open' : ''}`}>{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</div><RollLink href="#contact" className="nav-contact">Let's Connect</RollLink><button className="menu-button" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></nav></header>
    <main id="main">
      <section id="home" className="hero-section"><ParticlePortrait enabled={animate} /><div className="hero-main"><h1><span>Abhyoday</span><em>Kumar</em></h1><p className="hero-intro">I design and develop fast, interactive and scalable digital products that blend creativity with engineering.</p><div className="hero-actions"><RollLink href="#projects" className="pill-link">Explore Projects</RollLink><a className="underlined-link" href="#contact">Let's Connect</a></div></div></section>
      <section id="whatido" className="content-section about-section content-width"><Heading title="About" emphasis="Me" /><div className="about-layout"><div className="about-copy reveal"><p className="about-description"><span className="sr-only">{aboutText}</span><span aria-hidden="true">{aboutWords.map((word, index) => <span className="about-word" key={index}>{word}{index < aboutWords.length - 1 ? ' ' : ''}</span>)}</span></p><RollLink href="/Ak.pdf" className="pill-link">Download Resume</RollLink></div></div></section>
      <section id="skills" className="content-section content-width"><Heading title="Skill" emphasis="Matrix" /><div className="tabs reveal" role="group" aria-label="Skill categories">{['AI/ML', 'Web', 'Tools'].map(cat => <button type="button" key={cat} className={skillCategory === cat ? 'active' : ''} aria-pressed={skillCategory === cat} onClick={() => setSkillCategory(cat)}>{cat}</button>)}</div><div className="skills-grid">{skills.filter(skill => skill.category === skillCategory).map(skill => <article className="skill-card reveal" key={skill.id}><span className="eyebrow">{skill.category} / {skill.level}</span><h3>{skill.name}</h3><p>{skill.description}</p></article>)}</div></section>
      <section id="projects" className="content-section content-width"><Heading title="PROJECTS" emphasis="" /><div className="tabs reveal" role="group" aria-label="Project categories">{['Full Stack Development', 'AI/ML'].map(cat => <button type="button" key={cat} className={projectCategory === cat ? 'active' : ''} aria-pressed={projectCategory === cat} onClick={() => setProjectCategory(cat)}>{cat}</button>)}</div><div className="projects-grid">{shownProjects.map((project) => <article className="project-card reveal" key={project.id}>{project.image && <div className="project-image"><img src={project.image.startsWith('http') ? project.image : `/${project.image}`} alt={project.title} loading="lazy" /></div>}<div className="project-body"><p className="eyebrow">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tech.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-bottom"><span className="eyebrow">{project.timeline}</span><div>{project.links.github !== '#' && <a href={project.links.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub`}>GitHub <ArrowUpRight size={15} /></a>}{project.links.external !== '#' && <a href={project.links.external} target="_blank" rel="noopener noreferrer">View Project <ArrowUpRight size={15} /></a>}</div></div></div></article>)}</div></section>
      <section id="experience" className="content-section content-width"><Heading title="Experience" emphasis="Timeline" /><div className="experience-list"><span className="timeline-progress" aria-hidden="true" />{experience.map((item) => <article className="experience-item reveal" key={`${item.company}-${item.role}`}><span className="timeline-marker" aria-hidden="true" /><span className="eyebrow">{item.period}</span><div><h3>{item.role}</h3><p className="company">{item.company}</p>{item.description && item.description.split("\n").map((bullet) => <p key={bullet}>{bullet}</p>)}</div></article>)}</div></section>
      <section id="awards" className="content-section content-width"><Heading title="Awards &" emphasis="Certificates" /><div className="awards-layout"><div className="reveal"><h3 className="subheading">Certificates</h3>{certificates.map((item) => <article className="list-row" key={item.id}><div><h4>{item.title}</h4><p>{item.org} · {item.issuer}{item.date ? ` · ${item.date}` : ''}</p></div></article>)}</div><div className="reveal"><h3 className="subheading">Achievements</h3>{achievements.map((item) => <article className="list-row" key={item.id}><div><h4>{item.title}</h4>{item.id !== 'prompt-wars-runner-up' && <p>{item.org} · {item.type}</p>}</div></article>)}</div></div></section>
      <section id="contact" className="content-section contact-section content-width"><Heading title="Let's" emphasis="Connect" /><div className="contact-layout"><div className="contact-profiles reveal"><a href="https://www.linkedin.com/in/abhyoday-kumar-6aa715319/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><SocialIcon kind="linkedin" /></a><a href="https://github.com/Abhyoday-001" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><SocialIcon kind="github" /></a><a href="mailto:abhyodaysingh993@gmail.com" aria-label="Email"><SocialIcon kind="email" /></a></div><form className="contact-form reveal" onSubmit={submit}><div className="form-grid"><label>Identification [Name] *<input name="name" required placeholder="Enter your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></label><label>Communication Port [Email] *<input type="email" name="email" required placeholder="name@domain.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></label><label>System ID [e.g. LinkedIn]<input name="systemId" placeholder="@username" value={form.systemId} onChange={e => setForm({ ...form, systemId: e.target.value })} /></label><label>Secure Frequency [Number]<input name="number" placeholder="+1 234 567 890" value={form.number} onChange={e => setForm({ ...form, number: e.target.value })} /></label></div><label>Message Payload<textarea name="purpose" rows={5} placeholder="Define project scope and intent..." value={form.purpose} onChange={e => setForm({ ...form, purpose: e.target.value })} /></label><button type="submit" disabled={status === 'sending'}>Transmit Payload <ArrowRight size={18} /></button><p role="status" aria-live="polite">{status === 'sending' ? 'Synchronizing...' : status === 'success' ? 'Nexus Link Established' : status === 'error' ? 'Connection Failed - Retry' : ''}</p></form></div></section>
    </main>
    <footer className="footer content-width"><a className="brand" href="#home">Abhyoday <em>Kumar</em></a><p>© {new Date().getFullYear()} ABHYODAY_KUMAR. All rights reserved.</p><div><a href="https://www.linkedin.com/in/abhyoday-kumar-6aa715319/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><SocialIcon kind="linkedin" /></a><a href="https://github.com/Abhyoday-001" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><SocialIcon kind="github" /></a><a href="mailto:abhyodaysingh993@gmail.com" aria-label="Email"><SocialIcon kind="email" /></a></div></footer><button className="motion-toggle" type="button" onClick={() => setMotionOn((value) => !value)} aria-pressed={motionOn && !reducedMotion} disabled={reducedMotion}>Motion {motionOn && !reducedMotion ? 'on' : 'off'}</button><Analytics />
  </div>;
}
export default App;
