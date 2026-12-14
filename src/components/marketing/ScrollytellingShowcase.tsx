import * as React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, FileText, FolderArchive, Package, Store } from 'lucide-react';
import { FACTURA_MODULES } from '@/data/features';
import { RealisticPhone3D, type FacturaScreenId } from './RealisticPhone3D';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface ChapterPose {
  id: FacturaScreenId;
  step: string;
  tiltX: number;
  tiltY: number;
  accentBorder: string;
  pillClass: string;
  iconBgClass: string;
}

const CHAPTER_POSES: Record<FacturaScreenId, ChapterPose> = {
  catalogue: {
    id: 'catalogue',
    step: '01',
    tiltX: 4,
    tiltY: -15,
    accentBorder: 'border-[#253BB4] dark:border-[#A9F4D9]',
    pillClass: 'bg-[var(--tone-cobalt-tint)] text-[var(--tone-cobalt-ink)]',
    iconBgClass: 'bg-gradient-to-br from-[#253BB4] to-[#3B57EE] text-[#A9F4D9]',
  },
  factures: {
    id: 'factures',
    step: '02',
    tiltX: 2,
    tiltY: 13,
    accentBorder: 'border-[#095346] dark:border-[#D7F2A0]',
    pillClass: 'bg-[var(--tone-jade-tint)] text-[var(--tone-jade-ink)]',
    iconBgClass: 'bg-gradient-to-br from-[#095346] to-[#0E7A67] text-[#D7F2A0]',
  },
  profil: {
    id: 'profil',
    step: '03',
    tiltX: -4,
    tiltY: -11,
    accentBorder: 'border-[#663569] dark:border-[#FFC8A5]',
    pillClass: 'bg-[var(--tone-plum-tint)] text-[var(--tone-plum-ink)]',
    iconBgClass: 'bg-gradient-to-br from-[#663569] to-[#8C4A90] text-[#FFC8A5]',
  },
  sauvegardes: {
    id: 'sauvegardes',
    step: '04',
    tiltX: 6,
    tiltY: 11,
    accentBorder: 'border-[#1B3358] dark:border-[#B8E0FF]',
    pillClass: 'bg-[var(--tone-navy-tint)] text-[var(--tone-navy-ink)]',
    iconBgClass: 'bg-gradient-to-br from-[#1B3358] to-[#284C82] text-[#B8E0FF]',
  },
};

export function ScrollytellingShowcase() {
  const orderedModules = React.useMemo(() => {
    const order: FacturaScreenId[] = ['catalogue', 'factures', 'profil', 'sauvegardes'];
    return order
      .map((id) => FACTURA_MODULES.find((m) => m.id === id))
      .filter((m): m is NonNullable<typeof m> => Boolean(m));
  }, []);

  const [activeIndex, setActiveIndex] = React.useState(0);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const pinWrapRef = React.useRef<HTMLDivElement>(null);
  const progressRef = React.useRef<HTMLDivElement>(null);
  const chapterRefs = React.useRef<Array<HTMLElement | null>>([]);

  React.useEffect(() => {
    const stage = stageRef.current;
    const pinWrap = pinWrapRef.current;
    const progress = progressRef.current;
    if (!stage || !pinWrap) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      // Épinglage du téléphone 3D pendant le défilement des 4 chapitres
      ScrollTrigger.create({
        trigger: stage,
        start: 'top 96px',
        end: 'bottom bottom',
        pin: pinWrap,
        pinSpacing: false,
      });

      // Barre de progression scrubée au scroll
      if (progress) {
        gsap.fromTo(
          progress,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: stage,
              start: 'top 25%',
              end: 'bottom 75%',
              scrub: 0.4,
            },
          },
        );
      }

      // Synchronisation chapitre actif <-> téléphone 3D
      chapterRefs.current.forEach((el, idx) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  const activeModule = orderedModules[activeIndex] ?? orderedModules[0]!;
  const activePose = CHAPTER_POSES[activeModule.id];

  const handleScreenSelect = (screenId: FacturaScreenId) => {
    const idx = orderedModules.findIndex((m) => m.id === screenId);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
  };

  return (
    <div ref={stageRef} className="relative mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
      {/* Colonne gauche : Chapitres narratifs + barre de progression */}
      <div className="relative space-y-6 lg:col-span-6 lg:space-y-16 lg:pb-16">
        {/* Rail de progression (desktop) */}
        <div
          aria-hidden="true"
          className="absolute top-6 bottom-12 left-5 hidden w-1 rounded-full bg-[var(--border)] lg:block"
        >
          <div
            ref={progressRef}
            className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#253BB4] via-[#095346] to-[#663569]"
            style={{ transform: 'scaleY(0)' }}
          />
        </div>

        {orderedModules.map((mod, idx) => {
          const pose = CHAPTER_POSES[mod.id];
          const isActive = idx === activeIndex;

          return (
            <article
              key={mod.id}
              ref={(el) => {
                chapterRefs.current[idx] = el;
              }}
              className={cn(
                'glass-card relative rounded-[26px] p-6 transition-all duration-300 sm:p-7 lg:ml-12',
                isActive
                  ? cn('border-2 shadow-[var(--shadow-elevated)]', pose.accentBorder)
                  : 'opacity-80 hover:opacity-100',
              )}
            >
              {/* Pastille numérotée sur le rail */}
              <span
                aria-hidden="true"
                className={cn(
                  'absolute top-7 -left-[50px] hidden h-7 w-7 items-center justify-center rounded-full border-2 text-[11px] font-extrabold transition-colors lg:flex',
                  isActive
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--on-primary)]'
                    : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-muted)]',
                )}
              >
                {pose.step}
              </span>

              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    'inline-flex h-11 w-11 items-center justify-center rounded-2xl shadow-sm',
                    pose.iconBgClass,
                  )}
                >
                  {mod.id === 'catalogue' && <Package className="h-5 w-5" aria-hidden="true" />}
                  {mod.id === 'factures' && <FileText className="h-5 w-5" aria-hidden="true" />}
                  {mod.id === 'profil' && <Store className="h-5 w-5" aria-hidden="true" />}
                  {mod.id === 'sauvegardes' && (
                    <FolderArchive className="h-5 w-5" aria-hidden="true" />
                  )}
                </span>
                <div>
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-0.5 text-[11px] font-extrabold',
                      pose.pillClass,
                    )}
                  >
                    Chapitre {pose.step} • {mod.badge}
                  </span>
                </div>
              </div>

              <h3 className="mt-4 text-xl font-extrabold tracking-tight text-[var(--text)]">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="cursor-pointer text-left hover:text-[var(--primary)] focus-visible:underline"
                >
                  {mod.title}
                </button>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{mod.summary}</p>

              <ul className="mt-4 space-y-2">
                {mod.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[var(--text-muted)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 rounded-2xl bg-[var(--surface-muted)]/80 px-4 py-2.5 text-xs font-bold text-[var(--text)]">
                {mod.benefit}
              </p>
            </article>
          );
        })}
      </div>

      {/* Colonne droite : Téléphone 3D épinglé */}
      <div className="lg:col-span-6">
        <div ref={pinWrapRef} className="py-4">
          <RealisticPhone3D
            activeScreen={activeModule.id}
            onScreenChange={handleScreenSelect}
            tiltX={activePose.tiltX}
            tiltY={activePose.tiltY}
            showTabs
          />
        </div>
      </div>
    </div>
  );
}
