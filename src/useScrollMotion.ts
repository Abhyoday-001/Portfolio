import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const sceneTargets = '#home h1, .heading-letter, .heading-rule, .about-word, .skill-hex, .timeline-progress, .timeline-marker, .experience-item > .eyebrow, .experience-item > div, #awards .awards-layout > div:last-child .list-row, #contact .section-heading h2, #contact .contact-profiles a';

function clearSceneStyles() {
  document.querySelectorAll<HTMLElement>(sceneTargets).forEach((element) => {
    element.style.removeProperty('transform');
    element.style.removeProperty('opacity');
    element.style.removeProperty('visibility');
    element.style.removeProperty('transform-origin');
  });
}

export function useScrollMotion(enabled: boolean) {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.motion = enabled ? 'on' : 'off';
    if (!enabled) {
      clearSceneStyles();
      return;
    }

    const lenis = new Lenis({ autoRaf: false, lerp: 0.12, smoothWheel: true, anchors: true });
    const updateScroll = () => ScrollTrigger.update();
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', updateScroll);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    root.dataset.scrollActive = 'true';

    const media = gsap.matchMedia();
    let disposed = false;
    try {
      media.add({ desktop: '(min-width: 761px)', mobile: '(max-width: 760px)' }, (context) => {
        const mobile = Boolean(context.conditions?.mobile);
        const hero = document.querySelector<HTMLElement>('#home');
        const name = hero?.querySelector<HTMLElement>('h1');
        if (hero && name) {
          gsap.fromTo(name, { scale: 1, opacity: 1, y: 0 }, {
            scale: mobile ? 0.9 : 0.72, opacity: 0, y: mobile ? -12 : -25, ease: 'none',
            scrollTrigger: {
              trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.35,
              onUpdate: (self) => window.dispatchEvent(new CustomEvent('portrait-scroll', { detail: self.progress })),
            },
          });
        }

        document.querySelectorAll<HTMLElement>('.content-section .section-heading').forEach((heading) => {
          const letters = heading.querySelectorAll<HTMLElement>('.heading-letter');
          const rule = heading.querySelector<HTMLElement>('.heading-rule');
          if (!letters.length || !rule) return;
          const timeline = gsap.timeline({ scrollTrigger: { trigger: heading, start: 'top 88%', end: 'top 38%', scrub: 0.4 } });
          timeline.fromTo(letters, { yPercent: 115 }, { yPercent: 0, stagger: mobile ? 0.018 : 0.025, duration: 0.7, ease: 'none' });
          timeline.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 0.2, ease: 'none' });
        });

        const about = document.querySelector<HTMLElement>('#whatido');
        const words = about?.querySelectorAll<HTMLElement>('.about-word');
        if (about && words?.length) {
          gsap.fromTo(words, { opacity: 0.25 }, {
            opacity: 1, stagger: 0.018, duration: 0.16, ease: 'none',
            scrollTrigger: {
              trigger: about,
              start: mobile ? 'top 80%' : 'top 12%',
              end: mobile ? 'bottom 35%' : '+=360',
              scrub: 0.35,
              pin: !mobile,
              pinSpacing: true,
            },
          });
        }

        document.querySelectorAll<HTMLElement>('#skills .skill-cluster').forEach((cluster) => {
          const cells = Array.from(cluster.querySelectorAll<HTMLElement>('.skill-hex'));
          const comb = cluster.querySelector<HTMLElement>('.skill-comb');
          if (!comb || !cells.length) return;
          const centre = comb.getBoundingClientRect();
          const centreX = centre.left + centre.width / 2;
          const centreY = centre.top + centre.height / 2;
          const ordered = cells.map((cell) => {
            const rect = cell.getBoundingClientRect();
            const x = rect.left + rect.width / 2 - centreX;
            const y = rect.top + rect.height / 2 - centreY;
            return { cell, x, y, distance: Math.hypot(x, y) };
          }).sort((a, b) => a.distance - b.distance);
          const timeline = gsap.timeline({ scrollTrigger: { trigger: cluster, start: 'top 85%', toggleActions: 'play none none none' } });
          ordered.forEach(({ cell, x, y }, index) => {
            timeline.fromTo(cell, { x: -x * 0.22, y: -y * 0.22, scale: 0.72, opacity: 0.15 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.65, ease: 'power2.out' }, index * 0.07);
          });
        });

        const experience = document.querySelector<HTMLElement>('.experience-list');
        const progress = experience?.querySelector<HTMLElement>('.timeline-progress');
        if (experience && progress) {
          gsap.fromTo(progress, { scaleY: 0 }, {
            scaleY: 1, ease: 'none',
            scrollTrigger: { trigger: experience, start: 'top 65%', end: 'bottom 65%', scrub: 0.35 },
          });
          experience.querySelectorAll<HTMLElement>('.experience-item').forEach((entry) => {
            const marker = entry.querySelector<HTMLElement>('.timeline-marker');
            const content = entry.querySelectorAll<HTMLElement>(':scope > .eyebrow, :scope > div');
            const trigger = { trigger: entry, start: 'top 72%', end: 'top 55%', scrub: 0.35 };
            if (marker) gsap.fromTo(marker, { scale: 0.35, opacity: 0.25 }, { scale: 1, opacity: 1, ease: 'none', scrollTrigger: trigger });
            gsap.fromTo(content, { scaleY: 0.82, y: 14, opacity: 0.35 }, { scaleY: 1, y: 0, opacity: 1, transformOrigin: 'center center', ease: 'none', scrollTrigger: trigger });
          });
        }

        document.querySelectorAll<HTMLElement>('#awards .awards-layout > div:last-child .list-row').forEach((entry, index) => {
          gsap.fromTo(entry, { y: -Math.min(index, 4) * (mobile ? 20 : 44), scale: 0.96, opacity: 0.4 }, {
            y: 0, scale: 1, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: entry, start: 'top 92%', end: 'top 58%', scrub: 0.45 },
          });
        });

        const contact = document.querySelector<HTMLElement>('#contact');
        const contactHeading = contact?.querySelector<HTMLElement>('.section-heading h2');
        if (contact && contactHeading) {
          gsap.fromTo(contactHeading, { scale: mobile ? 0.9 : 0.78 }, {
            scale: 1, ease: 'none',
            scrollTrigger: { trigger: contact, start: 'top 90%', end: 'top 50%', scrub: 0.4 },
          });
          const logos = contact.querySelectorAll<HTMLElement>('.contact-profiles a');
          gsap.fromTo(logos, { y: mobile ? 15 : 28, opacity: 0 }, {
            y: 0, opacity: 1, stagger: 0.16, ease: 'none',
            scrollTrigger: { trigger: contact.querySelector('.contact-profiles'), start: 'top 90%', end: 'top 58%', scrub: 0.4 },
          });
        }
      });
      requestAnimationFrame(() => { if (!disposed) ScrollTrigger.refresh(); });
      document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh(); });
    } catch {
      media.revert();
      clearSceneStyles();
      root.removeAttribute('data-scroll-active');
    }

    return () => {
      disposed = true;
      media.revert();
      clearSceneStyles();
      window.dispatchEvent(new CustomEvent('portrait-scroll', { detail: 0 }));
      lenis.off('scroll', updateScroll);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      root.removeAttribute('data-scroll-active');
    };
  }, [enabled]);
}
