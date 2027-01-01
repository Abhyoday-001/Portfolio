import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';

type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  timeline: string;
  links: { github: string; external: string };
};

type Props = { items: Project[]; motionEnabled: boolean };

function ProjectCard({ project, front, expanded, onToggle, staticView }: {
  project: Project;
  front: boolean;
  expanded: boolean;
  onToggle: () => void;
  staticView: boolean;
}) {
  const canExpand = !staticView && front && project.description.length > 120;
  return <div className={`carousel-card-content ${front ? 'is-front' : ''} ${expanded || staticView ? 'is-expanded' : ''}`}>
    {project.image ? <div className="carousel-image"><img src={project.image.startsWith('http') ? project.image : `/${project.image}`} alt={project.title} loading="lazy" /></div> : <div className="carousel-image is-empty" aria-hidden="true" />}
    <div className="carousel-card-body">
      <p className="carousel-category">{project.category}</p>
      <h3>{project.title}</h3>
      <p className="carousel-description">{project.description}</p>
      {canExpand && <button className="carousel-expand" type="button" aria-expanded={expanded} onClick={(event) => { event.stopPropagation(); onToggle(); }}>{expanded ? 'Show less' : 'Show more'}</button>}
      <div className="carousel-tech">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
      <div className="carousel-card-bottom">
        {project.timeline && <span>{project.timeline}</span>}
        <div className="carousel-links">
          {project.links.github !== '#' && <a href={project.links.github} target="_blank" rel="noopener noreferrer" tabIndex={front || staticView ? 0 : -1} aria-label={`${project.title} GitHub`}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>}
          {project.links.external !== '#' && <a href={project.links.external} target="_blank" rel="noopener noreferrer" tabIndex={front || staticView ? 0 : -1}>View Project <ArrowUpRight size={14} aria-hidden="true" /></a>}
        </div>
      </div>
    </div>
  </div>;
}

function geometry(count: number) {
  const width = window.innerWidth <= 620 ? Math.min(260, window.innerWidth - 48) : 300;
  const radius = count < 2 ? 0 : Math.ceil((width + 24) / (2 * Math.sin(Math.PI / count)));
  return { width, radius };
}

function normalized(degrees: number) {
  return ((degrees + 180) % 360 + 360) % 360 - 180;
}

export default function ProjectCarousel({ items, motionEnabled }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const rotationRef = useRef(0);
  const velocityRef = useRef(0);
  const targetRef = useRef<number | null>(null);
  const targetIndexRef = useRef<number | null>(null);
  const activeRef = useRef(0);
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const touchUntilRef = useRef(0);
  const suppressClickRef = useRef(false);
  const dragRef = useRef({ pointerId: -1, x: 0, startX: 0, time: 0, moved: false });
  const angle = items.length ? 360 / items.length : 0;
  const initial = geometry(items.length);

  function spinTo(index: number) {
    const desired = -index * angle;
    targetRef.current = desired + Math.round((rotationRef.current - desired) / 360) * 360;
    targetIndexRef.current = index;
    velocityRef.current = 0;
    setExpandedId(null);
  }

  function step(direction: number) {
    const current = targetIndexRef.current ?? activeRef.current;
    spinTo((current + direction + items.length) % items.length);
  }

  useEffect(() => {
    if (!motionEnabled || !items.length) return;
    const stage = stageRef.current;
    const ring = ringRef.current;
    if (!stage || !ring) return;
    let frame = 0;
    let visible = true;
    let last = performance.now();
    let perspectiveScale = 1;

    const resize = () => {
      const { width, radius } = geometry(items.length);
      const perspective = window.innerWidth <= 620 ? 900 : 1100;
      perspectiveScale = (perspective - radius) / perspective;
      stage.style.setProperty('--carousel-card-width', `${width}px`);
      stage.style.setProperty('--carousel-radius', `${radius}px`);
    };
    const draw = () => {
      const rotation = rotationRef.current;
      ring.style.transform = `rotateY(${rotation}deg)`;
      let nearest = 0;
      let smallest = Infinity;
      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const relative = normalized(index * angle + rotation);
        const distance = Math.abs(relative);
        if (distance < smallest) { smallest = distance; nearest = index; }
        const depth = (Math.cos(relative * Math.PI / 180) + 1) / 2;
        const scale = perspectiveScale * (0.72 + depth * 0.28);
        card.style.transform = `rotateY(${-relative}deg) scale(${scale})`;
        card.style.opacity = String(0.16 + depth * 0.84);
        card.style.zIndex = String(Math.round(depth * 100));
      });
      if (nearest !== activeRef.current) {
        activeRef.current = nearest;
        setActiveIndex(nearest);
        setExpandedId(null);
      }
    };
    const tick = (time: number) => {
      if (!visible) return;
      const dt = Math.min(time - last, 50);
      last = time;
      if (targetRef.current !== null) {
        rotationRef.current += (targetRef.current - rotationRef.current) * Math.min(1, dt * 0.012);
        if (Math.abs(targetRef.current - rotationRef.current) < 0.08) {
          rotationRef.current = targetRef.current;
          targetRef.current = null;
          targetIndexRef.current = null;
        }
      } else if (Math.abs(velocityRef.current) > 0.015) {
        rotationRef.current += velocityRef.current * dt / 16;
        velocityRef.current *= Math.pow(0.94, dt / 16);
      } else if (!hoverRef.current && !focusRef.current && !dragRef.current.moved && time > touchUntilRef.current) {
        rotationRef.current -= dt * 0.0045;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) { last = performance.now(); touchUntilRef.current = Math.max(touchUntilRef.current, last + 2400); frame = requestAnimationFrame(tick); }
      if (!visible && frame) { cancelAnimationFrame(frame); frame = 0; }
    });
    const resizer = new ResizeObserver(resize);
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || event.ctrlKey) return;
      event.preventDefault();
      const pixels = event.deltaX * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stage.clientWidth : 1);
      targetRef.current = null;
      targetIndexRef.current = null;
      velocityRef.current = 0;
      rotationRef.current -= pixels * 0.24;
      touchUntilRef.current = performance.now() + 1600;
    };
    observer.observe(stage);
    resizer.observe(stage);
    stage.addEventListener('wheel', onWheel, { passive: false });
    resize();
    draw();
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); resizer.disconnect(); stage.removeEventListener('wheel', onWheel); };
  }, [angle, items.length, motionEnabled]);

  function pointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, startX: event.clientX, time: performance.now(), moved: false };
    targetRef.current = null;
    targetIndexRef.current = null;
    velocityRef.current = 0;
    if (event.pointerType !== 'mouse') touchUntilRef.current = Infinity;
  }

  function pointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (drag.pointerId !== event.pointerId) return;
    const delta = event.clientX - drag.x;
    if (Math.abs(event.clientX - drag.startX) > 5) {
      if (!drag.moved) event.currentTarget.setPointerCapture(event.pointerId);
      drag.moved = true;
      rotationRef.current += delta * 0.34;
      const elapsed = Math.max(8, performance.now() - drag.time);
      velocityRef.current = Math.max(-6, Math.min(6, delta * 0.34 / elapsed * 16));
    }
    drag.x = event.clientX;
    drag.time = performance.now();
  }

  function pointerUp(event: PointerEvent<HTMLDivElement>) {
    if (dragRef.current.pointerId !== event.pointerId) return;
    if (dragRef.current.moved) {
      suppressClickRef.current = true;
      window.setTimeout(() => { suppressClickRef.current = false; }, 0);
    }
    dragRef.current.pointerId = -1;
    dragRef.current.moved = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    if (event.pointerType !== 'mouse') touchUntilRef.current = performance.now() + 1600;
  }

  if (!items.length) return null;
  if (!motionEnabled) return <div className="carousel-static-grid">{items.map((project) => <article className="carousel-static-card" key={project.id}><ProjectCard project={project} front expanded staticView onToggle={() => {}} /></article>)}</div>;

  return <div className="project-carousel" tabIndex={0} role="region" aria-label="Projects carousel. Drag, swipe horizontally with two fingers, or use left and right arrow keys to change projects." onKeyDown={(event) => { if (event.target !== event.currentTarget) return; if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); step(event.key === 'ArrowRight' ? 1 : -1); } }} onMouseEnter={() => { hoverRef.current = true; }} onMouseLeave={() => { hoverRef.current = false; }} onFocusCapture={() => { focusRef.current = true; }} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) focusRef.current = false; }}>
    <div className={`carousel-stage ${expandedId ? 'is-expanded' : ''}`} ref={stageRef} style={{ '--carousel-card-width': `${initial.width}px`, '--carousel-radius': `${initial.radius}px` } as CSSProperties} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp}>
      <div className="carousel-ring" ref={ringRef}>
        {items.map((project, index) => {
          const front = index === activeIndex;
          return <article className="carousel-slot" key={project.id} style={{ '--slot-angle': `${index * angle}deg` } as CSSProperties} onClick={() => { if (!suppressClickRef.current && !front) spinTo(index); }} onKeyDown={(event) => { if (!front && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); spinTo(index); } }} role={front ? 'group' : 'button'} aria-label={front ? project.title : `Bring ${project.title} to front`} tabIndex={front ? -1 : 0}>
            <div className="carousel-card" ref={(element) => { cardRefs.current[index] = element; }}>
              <ProjectCard project={project} front={front} expanded={expandedId === project.id} staticView={false} onToggle={() => setExpandedId(expandedId === project.id ? null : project.id)} />
            </div>
          </article>;
        })}
      </div>
    </div>
    <div className="carousel-controls" aria-live="polite">{activeIndex + 1} / {items.length}</div>
  </div>;
}
