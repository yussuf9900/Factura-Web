import * as React from 'react';
import gsap from 'gsap';
import { FolderCopy, Inventory2, ReceiptLong, Storefront } from './MockupIcons';
import { cn } from '@/lib/utils';

export type FacturaScreenId = 'catalogue' | 'factures' | 'sauvegardes' | 'profil';

interface ScreenConfig {
  id: FacturaScreenId;
  label: string;
  bannerGradient: string;
  bannerAccent: string;
  haloColor: string;
  title: string;
  subtitle: string;
}

export const FACTURA_SCREENS: ScreenConfig[] = [
  {
    id: 'catalogue',
    label: 'Catalogue',
    bannerGradient: 'linear-gradient(135deg, #253BB4 0%, #3B57EE 100%)',
    bannerAccent: '#A9F4D9',
    haloColor: 'rgba(37, 59, 180, 0.38)',
    title: '12 articles • 9 photos',
    subtitle: 'Produits & services prêts à facturer',
  },
  {
    id: 'factures',
    label: 'Factures',
    bannerGradient: 'linear-gradient(135deg, #095346 0%, #0E7A67 100%)',
    bannerAccent: '#D7F2A0',
    haloColor: 'rgba(9, 83, 70, 0.38)',
    title: 'Facture #0014',
    subtitle: 'Export PDF A4 & PNG 144 DPI',
  },
  {
    id: 'profil',
    label: 'Profil',
    bannerGradient: 'linear-gradient(135deg, #663569 0%, #8C4A90 100%)',
    bannerAccent: '#FFC8A5',
    haloColor: 'rgba(102, 53, 105, 0.38)',
    title: 'Identité commerciale',
    subtitle: 'Logo, RCCM / NINEA / IFU, pied légal',
  },
  {
    id: 'sauvegardes',
    label: 'Sauvegardes',
    bannerGradient: 'linear-gradient(135deg, #1B3358 0%, #284C82 100%)',
    bannerAccent: '#B8E0FF',
    haloColor: 'rgba(27, 51, 88, 0.42)',
    title: 'Archive locale JSON',
    subtitle: 'SQLite + photos en un seul fichier',
  },
];

interface RealisticPhone3DProps {
  activeScreen?: FacturaScreenId;
  onScreenChange?: (screen: FacturaScreenId) => void;
  tiltX?: number;
  tiltY?: number;
  interactiveTilt?: boolean;
  showTabs?: boolean;
  className?: string;
}

export function RealisticPhone3D({
  activeScreen,
  onScreenChange,
  tiltX = 5,
  tiltY = -12,
  interactiveTilt = false,
  showTabs = true,
  className,
}: RealisticPhone3DProps) {
  const [internalScreen, setInternalScreen] = React.useState<FacturaScreenId>('catalogue');
  const currentId = activeScreen ?? internalScreen;
  const current = FACTURA_SCREENS.find((s) => s.id === currentId) ?? FACTURA_SCREENS[0]!;

  const stageRef = React.useRef<HTMLDivElement>(null);
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);

  const selectScreen = (id: FacturaScreenId) => {
    if (onScreenChange) {
      onScreenChange(id);
    } else {
      setInternalScreen(id);
    }
  };

  // Animation de rotation 3D lorsque tiltX / tiltY changent
  React.useEffect(() => {
    const phone = bodyRef.current;
    if (!phone) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(phone, { rotateX: 0, rotateY: 0 });
      return;
    }

    gsap.to(phone, {
      rotateX: tiltX,
      rotateY: tiltY,
      duration: 0.85,
      ease: 'power3.out',
    });
  }, [tiltX, tiltY]);

  // Inclinaison interactive 3D au survol de la souris (Hero)
  React.useEffect(() => {
    if (!interactiveTilt) return;
    const stage = stageRef.current;
    const phone = bodyRef.current;
    if (!stage || !phone) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const rx = gsap.quickTo(phone, 'rotateX', { duration: 0.45, ease: 'power3.out' });
    const ry = gsap.quickTo(phone, 'rotateY', { duration: 0.45, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      ry(nx * 24);
      rx(-ny * 16);
    };

    const onLeave = () => {
      rx(tiltX);
      ry(tiltY);
    };

    stage.addEventListener('mousemove', onMove);
    stage.addEventListener('mouseleave', onLeave);
    return () => {
      stage.removeEventListener('mousemove', onMove);
      stage.removeEventListener('mouseleave', onLeave);
    };
  }, [interactiveTilt, tiltX, tiltY]);

  // Transition fluide du contenu d'écran
  React.useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.fromTo(
      el.children,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.34,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      },
    );
  }, [currentId]);

  return (
    <div
      ref={stageRef}
      className={cn('perspective-stage relative mx-auto w-full max-w-[360px]', className)}
    >
      {/* Halo coloré dynamique */}
      <div
        className="pointer-events-none absolute -inset-8 -z-10 rounded-full blur-3xl transition-colors duration-700"
        style={{ background: current.haloColor }}
        aria-hidden="true"
      />

      {showTabs && (
        <div
          className="glass-card mb-5 flex flex-wrap justify-center gap-1 rounded-2xl p-1.5"
          role="tablist"
          aria-label="Aperçu des écrans Factura"
        >
          {FACTURA_SCREENS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={currentId === tab.id}
              onClick={() => selectScreen(tab.id)}
              className={cn(
                'cursor-pointer rounded-xl px-2.5 py-1.5 text-xs font-bold transition-all duration-200',
                currentId === tab.id
                  ? 'text-white shadow-sm'
                  : 'text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]',
              )}
              style={currentId === tab.id ? { background: tab.bannerGradient } : undefined}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Volume 3D du smartphone */}
      <div
        ref={bodyRef}
        className="preserve-3d relative mx-auto w-[316px] select-none sm:w-[330px]"
        style={{ transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)` }}
      >
        {/* Tranche gauche métallisée + boutons Volume */}
        <div
          aria-hidden="true"
          className="absolute top-6 bottom-6 left-0 w-[14px] rounded-l-md bg-gradient-to-b from-[#4a5472] via-[#2b3248] to-[#4a5472]"
          style={{ transform: 'rotateY(-90deg) translateZ(7px)' }}
        >
          <span className="absolute top-20 -left-[2px] h-9 w-[3px] rounded-full bg-[#68759c]" />
          <span className="absolute top-32 -left-[2px] h-9 w-[3px] rounded-full bg-[#68759c]" />
        </div>

        {/* Tranche droite métallisée + bouton Power */}
        <div
          aria-hidden="true"
          className="absolute top-6 right-0 bottom-6 w-[14px] rounded-r-md bg-gradient-to-b from-[#4a5472] via-[#2b3248] to-[#4a5472]"
          style={{ transform: 'rotateY(90deg) translateZ(7px)' }}
        >
          <span className="absolute top-28 -right-[2px] h-12 w-[3px] rounded-full bg-[#68759c]" />
        </div>

        {/* Face arrière solide */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[46px] bg-[#141826]"
          style={{ transform: 'translateZ(-8px) rotateY(180deg)' }}
        />

        {/* Châssis avant Titane + Lunette OLED */}
        <div
          className="relative overflow-hidden rounded-[46px] bg-gradient-to-br from-[#3c4563] via-[#1b2033] to-[#2e3650] p-[4px] shadow-[0_30px_60px_-15px_rgba(12,16,32,0.55)]"
          style={{ transform: 'translateZ(8px)' }}
        >
          {/* Lunette noire OLED */}
          <div className="relative overflow-hidden rounded-[42px] bg-[#0a0d16] p-[10px]">
            {/* Écran actif */}
            <div className="relative overflow-hidden rounded-[33px] bg-[var(--bg)] pb-2.5">
              {/* Barre d'état + Dynamic Island */}
              <div className="relative flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[10px] font-bold text-[var(--text)]">
                <span>9:41</span>

                {/* Dynamic Island réaliste avec lentille caméra */}
                <div
                  aria-hidden="true"
                  className="flex h-[22px] w-[86px] items-center justify-end rounded-full bg-[#090b12] px-2 shadow-inner"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-[#1d2847]"
                    style={{
                      background:
                        'radial-gradient(circle at 35% 35%, #4c6ef5 0%, #1c2447 55%, #070a14 100%)',
                    }}
                  />
                </div>

                {/* Indicateurs réseau / Wi-Fi / batterie */}
                <div className="flex items-center gap-1" aria-hidden="true">
                  <svg viewBox="0 0 16 12" className="h-2.5 w-3 fill-current">
                    <rect x="1" y="8" width="2.2" height="4" rx="0.6" />
                    <rect x="4.8" y="6" width="2.2" height="6" rx="0.6" />
                    <rect x="8.6" y="3.5" width="2.2" height="8.5" rx="0.6" />
                    <rect x="12.4" y="1" width="2.2" height="11" rx="0.6" />
                  </svg>
                  <svg viewBox="0 0 22 11" className="h-2.5 w-5">
                    <rect
                      x="0.75"
                      y="0.75"
                      width="17.5"
                      height="9.5"
                      rx="2.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      opacity="0.75"
                    />
                    <rect x="2.5" y="2.5" width="13.5" height="6" rx="1" fill="currentColor" />
                    <rect x="19.5" y="3.5" width="1.8" height="4" rx="0.8" fill="currentColor" />
                  </svg>
                </div>
              </div>

              {/* Contenu applicatif Factura */}
              <div className="px-3">
                {/* Barre FacturaBrand */}
                <div className="flex items-center justify-between py-1.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-[9px] bg-[#253BB4]">
                      <ReceiptLong className="h-3.5 w-3.5 text-[#C8F9E7]" />
                    </span>
                    <span className="font-display text-sm font-extrabold tracking-tight text-[var(--text)]">
                      Factura
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#A9F4D9]/45 px-2 py-0.5 text-[9px] font-extrabold text-[#095346] dark:bg-[#095346]/60 dark:text-[#A9F4D9]">
                    <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                    Hors-ligne
                  </span>
                </div>

                {/* WorkspaceBanner */}
                <div
                  className="mt-1.5 rounded-[20px] p-3.5 text-white shadow-sm transition-all duration-300"
                  style={{ background: current.bannerGradient }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className="inline-block rounded-full px-2 py-0.5 text-[9px] font-extrabold tracking-wider text-[#0F1738] uppercase"
                        style={{ backgroundColor: current.bannerAccent }}
                      >
                        {current.label}
                      </span>
                      <p className="font-display mt-1.5 text-sm leading-tight font-extrabold">
                        {current.title}
                      </p>
                      <p className="mt-0.5 text-[11px] opacity-90">{current.subtitle}</p>
                    </div>
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15"
                      aria-hidden="true"
                    >
                      {currentId === 'catalogue' && <Inventory2 className="h-4 w-4 text-white" />}
                      {currentId === 'factures' && <ReceiptLong className="h-4 w-4 text-white" />}
                      {currentId === 'sauvegardes' && <FolderCopy className="h-4 w-4 text-white" />}
                      {currentId === 'profil' && <Storefront className="h-4 w-4 text-white" />}
                    </div>
                  </div>
                </div>

                {/* Écran dynamique */}
                <div ref={contentRef} className="mt-2.5 min-h-[205px] space-y-2">
                  {currentId === 'catalogue' && (
                    <>
                      <PhoneRow
                        title="Pack Maintenance IT"
                        sub="Service"
                        right="45 000 F CFA"
                        pillBg="#A9F4D9"
                        pillText="#253BB4"
                        tag="SRV"
                      />
                      <PhoneRow
                        title="Routeur Wi-Fi 6 Pro"
                        sub="Produit"
                        right="85 000 F CFA"
                        pillBg="#B8E0FF"
                        pillText="#1B3358"
                        tag="PRD"
                      />
                      <PhoneRow
                        title="Installation réseau"
                        sub="Service"
                        right="25 000 F CFA"
                        pillBg="#D7F2A0"
                        pillText="#095346"
                        tag="SRV"
                      />
                    </>
                  )}

                  {currentId === 'factures' && (
                    <div className="surface-card space-y-2 rounded-[16px] p-3 text-[11px]">
                      <div className="flex justify-between font-bold text-[var(--text)]">
                        <span>Atelier Horizon SARL</span>
                        <span className="font-mono text-[10px] text-[var(--text-subtle)]">
                          14/12/2026
                        </span>
                      </div>
                      <div className="space-y-1 border-y border-[var(--border)] py-1.5 text-[10px] text-[var(--text-muted)]">
                        <div className="flex justify-between">
                          <span>2 × Routeur Wi-Fi 6 Pro</span>
                          <span className="font-bold text-[var(--text)]">170 000 F CFA</span>
                        </div>
                        <div className="flex justify-between">
                          <span>1 × Installation réseau</span>
                          <span className="font-bold text-[var(--text)]">25 000 F CFA</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[var(--text-muted)]">Total net</span>
                        <span className="text-xs font-extrabold text-[#095346] dark:text-[#D7F2A0]">
                          195 000 F CFA
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                        <span className="rounded-lg bg-[#095346] py-1.5 text-center text-[10px] font-bold text-white">
                          Exporter PDF
                        </span>
                        <span className="rounded-lg bg-[var(--surface-muted)] py-1.5 text-center text-[10px] font-bold text-[var(--text)]">
                          Export PNG
                        </span>
                      </div>
                    </div>
                  )}

                  {currentId === 'profil' && (
                    <div className="surface-card space-y-2 rounded-[16px] p-3 text-[11px]">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#663569] font-extrabold text-[#FFC8A5]">
                          AH
                        </div>
                        <div>
                          <p className="font-extrabold text-[var(--text)]">Atelier Horizon</p>
                          <p className="text-[10px] text-[var(--text-muted)]">RCCM / NINEA / IFU</p>
                        </div>
                      </div>
                      <div className="rounded-xl bg-[var(--surface-muted)] p-2 text-[10px] text-[var(--text-muted)]">
                        <p className="font-bold text-[var(--text)]">Pied de facture :</p>
                        <p>Merci pour votre confiance.</p>
                      </div>
                    </div>
                  )}

                  {currentId === 'sauvegardes' && (
                    <div className="surface-card space-y-2 rounded-[16px] p-3 text-[11px]">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold text-[var(--primary)]">
                          factura-sauvegarde.json
                        </span>
                        <span className="rounded-full bg-[#B8E0FF]/55 px-2 py-0.5 text-[9px] font-bold text-[#1B3358]">
                          Autonome
                        </span>
                      </div>
                      <p className="text-[10px] text-[var(--text-muted)]">
                        Inclut catalogue, factures, profil et photos encodées en base64.
                      </p>
                      <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                        <span className="rounded-lg bg-[#1B3358] py-1.5 text-center text-[10px] font-bold text-white">
                          Sauvegarder
                        </span>
                        <span className="rounded-lg bg-[var(--surface-muted)] py-1.5 text-center text-[10px] font-bold text-[var(--text)]">
                          Restaurer
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Barre NavigationBar */}
                <div className="mt-2.5 grid grid-cols-4 gap-1 rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-1">
                  {FACTURA_SCREENS.map((tab) => {
                    const isSelected = currentId === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => selectScreen(tab.id)}
                        className={cn(
                          'flex cursor-pointer flex-col items-center gap-0.5 rounded-xl py-1 text-[9px] transition-colors',
                          isSelected
                            ? 'bg-[var(--primary-container)] font-extrabold text-[var(--on-primary-container)]'
                            : 'font-semibold text-[var(--text-muted)]',
                        )}
                      >
                        {tab.id === 'catalogue' && <Inventory2 className="h-3.5 w-3.5" />}
                        {tab.id === 'factures' && <ReceiptLong className="h-3.5 w-3.5" />}
                        {tab.id === 'profil' && <Storefront className="h-3.5 w-3.5" />}
                        {tab.id === 'sauvegardes' && <FolderCopy className="h-3.5 w-3.5" />}
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Barre système home indicator */}
              <div
                className="mx-auto mt-2.5 h-1 w-24 rounded-full bg-[var(--text)]/25"
                aria-hidden="true"
              />

              {/* Reflet vitre spéculaire */}
              <div
                className="phone-glass-reflection pointer-events-none absolute inset-0"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Ombre portée 3D au sol */}
      <div
        aria-hidden="true"
        className="mx-auto mt-6 h-5 w-56 rounded-full bg-[#0f1738]/20 blur-xl dark:bg-black/55"
      />
    </div>
  );
}

function PhoneRow({
  title,
  sub,
  right,
  pillBg,
  pillText,
  tag,
}: {
  title: string;
  sub: string;
  right: string;
  pillBg: string;
  pillText: string;
  tag: string;
}) {
  return (
    <div className="surface-card flex items-center justify-between rounded-[14px] px-2.5 py-2">
      <div className="flex items-center gap-2">
        <span
          className="flex h-7 w-7 items-center justify-center rounded-lg text-[9px] font-extrabold"
          style={{ backgroundColor: pillBg, color: pillText }}
        >
          {tag}
        </span>
        <div>
          <p className="text-[11px] font-bold text-[var(--text)]">{title}</p>
          <p className="text-[9px] text-[var(--text-subtle)]">{sub}</p>
        </div>
      </div>
      <span className="text-[11px] font-extrabold text-[var(--primary)]">{right}</span>
    </div>
  );
}
