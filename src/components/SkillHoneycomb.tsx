import { useEffect, useState } from 'react';
import { siFirebase, siFlask, siGit, siGithub, siLangchain, siMongodb, siNextdotjs, siNodedotjs, siNumpy, siPython, siReact, siScikitlearn } from 'simple-icons';

type Skill = { id: string; name: string; level: number; category: string; description: string };

const logos: Record<string, string> = {
  python: siPython.path, langchain: siLangchain.path, numpy: siNumpy.path, sklearn: siScikitlearn.path,
  react: siReact.path, nextjs: siNextdotjs.path, nodejs: siNodedotjs.path, flask: siFlask.path,
  firebase: siFirebase.path, mongodb: siMongodb.path, git: siGit.path, github: siGithub.path,
};

function SkillLogo({ id }: { id: string }) {
  return logos[id] ? <svg className="skill-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={logos[id]} /></svg> : null;
}

export default function SkillHoneycomb({ skills }: { skills: Skill[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 620px)').matches);
  // Row membership is calculated in CSS-sized groups, so keep it in sync with the breakpoint.
  useEffect(() => {
    const media = window.matchMedia('(max-width: 620px)');
    const update = () => setMobile(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const perRow = mobile ? 2 : 5;
  const rows = Array.from({ length: Math.ceil(skills.length / perRow) }, (_, index) => skills.slice(index * perRow, (index + 1) * perRow));
  const current = skills.find((skill) => skill.id === (hovered ?? selected)) ?? skills[0];
  const activeSkill = skills.findIndex((skill) => skill.id === (hovered ?? selected));
  const activeRow = Math.floor(activeSkill / perRow);
  const activeColumn = activeSkill % perRow;

  if (!skills.length) return null;
  return <div className="skill-honeycombs"><div className="skill-cluster" onMouseLeave={() => setHovered(null)}>
    <h3>{Array.from(new Set(skills.map((skill) => skill.category))).join(' · ')}</h3>
    <div className="skill-comb">
      {rows.map((row, rowIndex) => <div className="skill-comb-row" key={rowIndex}>
        {row.map((skill, columnIndex) => {
          const active = (hovered ?? selected) === skill.id;
          const neighbor = !active && (hovered !== null || selected !== null) && Math.abs(rowIndex - activeRow) <= 1 && Math.abs(columnIndex - activeColumn) <= 1;
          return <button type="button" className={`skill-hex${active ? ' is-active' : ''}${neighbor ? ' is-neighbor' : ''}`} key={skill.id} aria-pressed={selected === skill.id} onClick={() => setSelected(skill.id)} onMouseEnter={() => setHovered(skill.id)} onFocus={() => setHovered(skill.id)} onBlur={() => setHovered(null)}>
            <svg className="skill-hex-outline" viewBox="0 0 110 127" preserveAspectRatio="none" aria-hidden="true"><path d="M55 1 L109 32.25 L109 94.75 L55 126 L1 94.75 L1 32.25 Z" /></svg>
            <span className="skill-hex-content"><SkillLogo id={skill.id} /><span>{skill.name}</span></span>
          </button>;
        })}
      </div>)}
    </div>
    <p className="skill-detail" aria-live="polite"><strong>{current.name}</strong><span>{current.category} / {current.level}</span><span>{current.description}</span></p>
  </div></div>;
}
