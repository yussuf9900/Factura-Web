import * as React from 'react';
import gsap from 'gsap';
import { FolderCopy, Inventory2, ReceiptLong, Storefront } from './MockupIcons';
import { cn } from '@/lib/utils';

type ScreenId = 'catalogue' | 'factures' | 'sauvegardes' | 'profil';

interface ScreenTab {
  id: ScreenId;
  label: string;
  bannerBg: string;
  bannerGradient: string;
  bannerAccent: string;
  haloColor: string;
  title: string;
  subtitle: string;
}

const SCREENS: ScreenTab[] = [
  {
    id: 'catalogue',
    label: 'Catalogue',
    bannerBg: '#253BB4',
    bannerGradient: 'linear-gradient(135deg, #253BB4 0%, #3B57EE 100%)',
    bannerAccent: '#A9F4D9',
    haloColor: 'rgba(37, 59, 180, 0.35)',
    title: '12 articles • 9 photos',
    subtitle: 'Produits & services prêts à facturer',
  },
  {
    id: 'factures',
    label: 'Factures',
    bannerBg: '#095346',
    bannerGradient: 'linear-gradient(135deg, #095346 0%, #0E7A67 100%)',
    bannerAccent: '#D7F2A0',
    haloColor: 'rgba(9, 83, 70, 0.35)',
    title: 'Facture #0014',
    subtitle: 'Export PDF A4 & PNG 144 DPI',
  },
  {
    id: 'sauvegardes',
    label: 'Sauvegardes',
    bannerBg: '#1B3358',
    bannerGradient: 'linear-gradient(135deg, #1B3358 0%, #284C82 100%)',
    bannerAccent: '#B8E0FF',
    haloColor: 'rgba(27, 51, 88, 0.38)',
    title: 'Archive locale JSON',
    subtitle: 'SQLite + photos en un seul fichier',
  },
  {
    id: 'profil',
    label: 'Profil',
    bannerBg: '#663569',
    bannerGradient: 'linear-gradient(135deg, #663569 0%, #8C4A90 100%)',
    bannerAccent: '#FFC8A5',
    haloColor: 'rgba(102, 53, 105, 0.35)',
    title: 'Identité commerciale',
    subtitle: 'Logo, RCCM / NINEA / IFU, pied légal',
  },
];

export function PhoneMockup() {
  const [active, setActive] = React.useState<ScreenId>('catalogue');
  const screenContentRef = React.useRef<HTMLDivElement>(null);
  const current = SCREENS.find((s) => s.id === active) ?? SCREENS[0]!;

  React.useEffect(() => {
    const el = screenContentRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.fromTo(
      el.children,
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.32,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      },
    );
  }, [active]);

  return (
    <div className="relative mx-auto w-full max-w-[365px]">
      {/* Halo coloré dynamique selon l'onglet actif */}
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[48px] blur-3xl transition-colors duration-500"
        style={{ background: current.haloColor }}
        aria-hidden="true"
      />

      {/* Sélecteur d'onglets coloré */}
      <div
        className="glass-card mb-4 flex flex-wrap justify-center gap-1.5 rounded-2xl p-1.5"
        role="tablist"
        aria-label="Aperçu des écrans Factura"
      >
        {SCREENS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            onClick={() => setActive(tab.id)}
            className={cn(
              'cursor-pointer rounded-xl px-3 py-1.5 text-xs font-bold transition-all duration-200',
              active === tab.id
                ? 'text-white shadow-sm'
                : 'text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]',
            )}
            style={active === tab.id ? { background: tab.bannerGradient } : undefined}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Châssis téléphone Glass + Cobalt */}
      <div className="gsap-float rounded-[38px] border-[5px] border-[var(--border-strong)] bg-[var(--bg)] p-3.5 shadow-[var(--shadow-elevated)]">
        {/* Encoche / barre d'état */}
        <div
          className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-[var(--border-strong)]"
          aria-hidden="true"
        />

        {/* Barre d'application FacturaBrand */}
        <div className="flex items-center justify-between px-1.5 py-1.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#253BB4] shadow-xs">
              <ReceiptLong className="h-4 w-4 text-[#C8F9E7]" />
            </span>
            <span className="font-display text-sm font-extrabold tracking-tight text-[var(--text)]">
              Factura
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#A9F4D9]/45 px-2.5 py-0.5 text-[10px] font-extrabold text-[#095346] dark:bg-[#095346]/60 dark:text-[#A9F4D9]">
            <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
            100 % local
          </span>
        </div>

        {/* WorkspaceBanner fidèle à lib/design.dart */}
        <div
          className="mt-2 rounded-[22px] p-4 text-white shadow-sm transition-all duration-300"
          style={{ background: current.bannerGradient }}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span
                className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-[#0F1738] uppercase"
                style={{ backgroundColor: current.bannerAccent }}
              >
                {current.label}
              </span>
              <p className="font-display mt-2 text-base leading-tight font-extrabold">
                {current.title}
              </p>
              <p className="mt-0.5 text-xs opacity-90">{current.subtitle}</p>
            </div>
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-xs"
              aria-hidden="true"
            >
              {active === 'catalogue' && <Inventory2 className="h-5 w-5 text-white" />}
              {active === 'factures' && <ReceiptLong className="h-5 w-5 text-white" />}
              {active === 'sauvegardes' && <FolderCopy className="h-5 w-5 text-white" />}
              {active === 'profil' && <Storefront className="h-5 w-5 text-white" />}
            </div>
          </div>
        </div>

        {/* Contenu dynamique de l'écran */}
        <div ref={screenContentRef} className="mt-3 min-h-[218px] space-y-2.5 px-0.5">
          {active === 'catalogue' && (
            <>
              <MockItemRow
                title="Pack Maintenance IT"
                kind="Service"
                price="45 000 F CFA"
                badgeColor="#A9F4D9"
                badgeText="#253BB4"
              />
              <MockItemRow
                title="Routeur Wi-Fi 6 Pro"
                kind="Produit"
                price="85 000 F CFA"
                badgeColor="#B8E0FF"
                badgeText="#1B3358"
              />
              <MockItemRow
                title="Installation réseau"
                kind="Service"
                price="25 000 F CFA"
                badgeColor="#D7F2A0"
                badgeText="#095346"
              />
            </>
          )}

          {active === 'factures' && (
            <div className="surface-card space-y-2.5 rounded-[18px] p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[var(--text)]">Atelier Horizon SARL</span>
                <span className="font-mono text-[var(--text-subtle)]">14/12/2026</span>
              </div>
              <div className="space-y-1.5 border-y border-[var(--border)] py-2 text-xs text-[var(--text-muted)]">
                <div className="flex justify-between">
                  <span>2 × Routeur Wi-Fi 6 Pro</span>
                  <span className="font-semibold text-[var(--text)]">170 000 F CFA</span>
                </div>
                <div className="flex justify-between">
                  <span>1 × Installation réseau</span>
                  <span className="font-semibold text-[var(--text)]">25 000 F CFA</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--text-muted)]">Total net</span>
                <span className="text-sm font-extrabold text-[#095346] dark:text-[#D7F2A0]">
                  195 000 F CFA
                </span>
              </div>
              <div className="flex gap-2 pt-1">
                <span className="flex-1 rounded-xl bg-[#095346] py-1.5 text-center text-[11px] font-bold text-white">
                  Exporter PDF
                </span>
                <span className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] py-1.5 text-center text-[11px] font-bold text-[var(--text)]">
                  Export PNG
                </span>
              </div>
            </div>
          )}

          {active === 'sauvegardes' && (
            <div className="surface-card space-y-2.5 rounded-[18px] p-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold text-[var(--primary)]">
                  factura-sauvegarde.json
                </span>
                <span className="rounded-full bg-[#B8E0FF]/50 px-2 py-0.5 text-[10px] font-bold text-[#1B3358]">
                  Valide
                </span>
              </div>
              <p className="text-[var(--text-muted)]">
                Archive complète : catalogue, lignes de factures, profil et photos base64.
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <span className="rounded-xl bg-[#1B3358] py-2 text-center font-bold text-white">
                  Créer sauvegarde
                </span>
                <span className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] py-2 text-center font-bold text-[var(--text)]">
                  Restaurer
                </span>
              </div>
            </div>
          )}

          {active === 'profil' && (
            <div className="surface-card space-y-2.5 rounded-[18px] p-3.5 text-xs">
              <div className="flex items-center gap-2.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#663569] font-extrabold text-[#FFC8A5]">
                  AH
                </div>
                <div>
                  <p className="font-extrabold text-[var(--text)]">Atelier Horizon</p>
                  <p className="text-[11px] text-[var(--text-muted)]">RCCM / NINEA / IFU</p>
                </div>
              </div>
              <div className="space-y-1 rounded-xl bg-[var(--surface-muted)] p-2.5 text-[11px] text-[var(--text-muted)]">
                <p className="font-semibold text-[var(--text)]">Pied de facture :</p>
                <p>Merci pour votre confiance. Paiement à réception.</p>
              </div>
            </div>
          )}
        </div>

        {/* NavigationBar fidèle aux 4 onglets */}
        <div className="mt-3 grid grid-cols-4 gap-1 rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-1.5">
          {SCREENS.map((tab) => {
            const isSelected = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                className={cn(
                  'flex cursor-pointer flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[10px] transition-all',
                  isSelected
                    ? 'bg-[var(--primary-container)] font-extrabold text-[var(--on-primary-container)]'
                    : 'font-semibold text-[var(--text-muted)] hover:text-[var(--text)]',
                )}
              >
                {tab.id === 'catalogue' && <Inventory2 className="h-4 w-4" />}
                {tab.id === 'factures' && <ReceiptLong className="h-4 w-4" />}
                {tab.id === 'sauvegardes' && <FolderCopy className="h-4 w-4" />}
                {tab.id === 'profil' && <Storefront className="h-4 w-4" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MockItemRow({
  title,
  kind,
  price,
  badgeColor,
  badgeText,
}: {
  title: string;
  kind: string;
  price: string;
  badgeColor: string;
  badgeText: string;
}) {
  return (
    <div className="surface-card flex items-center justify-between rounded-[16px] px-3 py-2.5 transition-transform hover:-translate-y-0.5">
      <div className="flex items-center gap-2.5">
        <span
          className="flex h-8 w-8 items-center justify-center rounded-xl text-[10px] font-extrabold"
          style={{ backgroundColor: badgeColor, color: badgeText }}
        >
          {kind === 'Service' ? 'SRV' : 'PRD'}
        </span>
        <div>
          <p className="text-xs font-bold text-[var(--text)]">{title}</p>
          <p className="text-[10px] text-[var(--text-subtle)]">{kind}</p>
        </div>
      </div>
      <span className="text-xs font-extrabold text-[var(--primary)]">{price}</span>
    </div>
  );
}
