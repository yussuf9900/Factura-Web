import * as React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function GsapStage() {
  React.useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Hero entrance chorégraphié
      const heroItems = document.querySelectorAll('.gsap-hero-item');
      const heroPhone = document.querySelector('.gsap-hero-phone');

      if (heroItems.length > 0) {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from(heroItems, {
          opacity: 0,
          y: 22,
          duration: 0.65,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        });

        if (heroPhone) {
          tl.from(
            heroPhone,
            {
              opacity: 0,
              y: 28,
              scale: 0.95,
              duration: 0.75,
              ease: 'back.out(1.3)',
              clearProps: 'transform,opacity',
            },
            '-=0.45',
          );
        }
      }

      // 2. Flottement doux du mockup Hero
      const floatEl = document.querySelector('.gsap-float');
      if (floatEl) {
        gsap.to(floatEl, {
          y: -8,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // 3. Bento Grids en vague (ui-ux-pro-max preset)
      document.querySelectorAll('.gsap-stagger-grid').forEach((grid) => {
        const items = grid.querySelectorAll('.gsap-stagger-item');
        if (items.length === 0) return;

        gsap.from(items, {
          opacity: 0,
          y: 24,
          scale: 0.96,
          duration: 0.55,
          stagger: { each: 0.08, from: 'start', grid: 'auto' },
          ease: 'back.out(1.2)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // 4. Révélation douce des sections au scroll
      document.querySelectorAll('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 20,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 5. Compteurs animés
      document.querySelectorAll<HTMLElement>('.gsap-counter').forEach((el) => {
        const target = Number(el.dataset.target ?? '0');
        const suffix = el.dataset.suffix ?? '';
        const counter = { value: 0 };

        gsap.to(counter, {
          value: target,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value)}${suffix}`;
          },
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return null;
}
