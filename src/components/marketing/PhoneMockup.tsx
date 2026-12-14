import * as React from 'react';
import { FolderCopy, Inventory2, ReceiptLong, Storefront } from './MockupIcons';
import { cn } from '@/lib/utils';

type ScreenId = 'catalogue' | 'factures' | 'sauvegardes' | 'profil';

interface ScreenTab {
  id: ScreenId;
  label: string;
  bannerBg: string;
  bannerInk: string;
  bannerAccent: string;
  title: string;
  subtitle: string;
}

const SCREENS: ScreenTab[] = [
  {
    id: 'catalogue',
    label: 'Catalogue',
    bannerBg: '#253BB4',
    bannerInk: '#FFFFFF',
    bannerAccent: '#A9F4D9',
    title: '12 articles • 9 photos',
    subtitle: 'Produits & services prêts à facturer',
  },
  {
    id: 'factures',
    label: 'Factures',
    bannerBg: '#095346',
    bannerInk: '#FFFFFF',
    bannerAccent: '#D7F2A0',
    title: 'Facture #0014',
    subtitle: 'Export PDF A4 & PNG 144 DPI',
  },
  {
    id: 'sauvegardes',
    label: 'Sauvegardes',
    bannerBg: '#1B3358',
    bannerInk: '#FFFFFF',
    bannerAccent: '#B8E0FF',
    title: 'Archive locale JSON',
    subtitle: 'SQLite + photos en un seul fichier',
  },
  {
    id: 'profil',
    label: 'Profil',
    bannerBg: '#663569',
    bannerInk: '#FFFFFF',
    bannerAccent: '#FFC8A5',
    title: 'Identité commerciale',
    subtitle: 'Logo, RCCM / NINEA / IFU, pied légal',
  },
];

export function PhoneMockup() {
  const [active, setActive] = React.useState<ScreenId>('catalogue');
  const current = SCREENS.find((s) => s.id === active) ?? SCREENS[0]!;

  return (
    <div className="mx-auto w-full max-w-[350px]">
      <div
        className="mb-3 flex flex-wrap justify-center gap-1.5"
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
              'cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition-colors',
              active === tab.id
                ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Châssis téléphone */}
      <div className="rounded-[34px] border-4 border-[var(--border-strong)] bg-[var(--bg)] p-3 shadow-[var(--shadow-elevated)]">
        {/* Barre d'application FacturaBrand */}
        <div className="flex items-center justify-between px-2 py-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-[9px] bg-[#253BB4]">
              <ReceiptLong className="h-4 w-4 text-[#C8F9E7]" />
            </span>
            <span className="text-sm font-extrabold tracking-tight text-[var(--text)]">
              Factura
            </span>
          </div>
          <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 text-[10px] font-bold text-[var(--text-muted)]">
            Hors-ligne
          </span>
        </div>

        {/* WorkspaceBanner fidèle à lib/design.dart */}
        <div
          className="mt-2 rounded-[20px] p-4 transition-colors duration-300"
          style={{ backgroundColor: current.bannerBg, color: current.bannerInk }}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span
                className="inline-block rounded-full px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-[#151F40] uppercase"
                style={{ backgroundColor: current.bannerAccent }}
              >
                {current.label}
              </span>
              <p className="mt-2 text-base leading-tight font-extrabold">{current.title}</p>
              <p className="mt-0.5 text-xs opacity-85">{current.subtitle}</p>
            </div>
            <div
              className="h-10 w-10 shrink-0 rounded-xl opacity-25"
              style={{ backgroundColor: current.bannerAccent }}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Contenu dynamique de l'écran */}
        <div className="mt-3 min-h-[210px] space-y-2.5 px-0.5">
          {active === 'catalogue' && (
            <>
              <MockItemRow title="Pack Maintenance IT" kind="Service" price="45 000 F CFA" />
              <MockItemRow title="Routeur Wi-Fi 6 Pro" kind="Produit" price="85 000 F CFA" />
              <MockItemRow title="Installation réseau" kind="Service" price="25 000 F CFA" />
            </>
          )}

          {active === 'factures' && (
            <div className="surface-card space-y-2.5 rounded-[18px] p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[var(--text)]">Atelier Horizon SARL</span>
                <span className="font-mono text-[var(--text-subtle)]">14/12/2026</span>
              </div>
              <div className="space-y-1 border-y border-[var(--border)] py-2 text-xs text-[var(--text-muted)]">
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
                <span className="text-xs font-bold text-[var(--text-muted)]">Total</span>
                <span className="text-sm font-extrabold text-[var(--primary)]">195 000 F CFA</span>
              </div>
              <div className="flex gap-2 pt-1">
                <span className="flex-1 rounded-xl bg-[var(--primary)] py-1.5 text-center text-[11px] font-bold text-[var(--on-primary)]">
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
              <p className="font-bold text-[var(--text)]">factura-sauvegarde-2026-12-14.json</p>
              <p className="text-[var(--text-muted)]">
                Inclut catalogue, lignes de factures, profil entreprise et photos encodées.
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <span className="rounded-xl bg-[var(--primary)] py-2 text-center font-bold text-[var(--on-primary)]">
                  Créer sauvegarde
                </span>
                <span className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] py-2 text-center font-bold text-[var(--text)]">
                  Restaurer
                </span>
              </div>
            </div>
          )}

          {active === 'profil' && (
            <div className="surface-card space-y-2 rounded-[18px] p-3.5 text-xs">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#663569] font-extrabold text-[#FFC8A5]">
                  AH
                </div>
                <div>
                  <p className="font-extrabold text-[var(--text)]">Atelier Horizon</p>
                  <p className="text-[11px] text-[var(--text-muted)]">RCCM / NINEA vérifié</p>
                </div>
              </div>
              <div className="space-y-1 pt-1 text-[11px] text-[var(--text-muted)]">
                <p>Pied de facture : Merci pour votre confiance.</p>
                <p>Apparaît automatiquement sur chaque PDF et PNG.</p>
              </div>
            </div>
          )}
        </div>

        {/* NavigationBar fidèle aux 4 onglets */}
        <div className="mt-3 grid grid-cols-4 gap-1 rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-1.5">
          {SCREENS.map((tab) => {
            const isSelected = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                className={cn(
                  'flex cursor-pointer flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[10px] transition-colors',
                  isSelected
                    ? 'bg-[var(--primary-container)] font-extrabold text-[var(--on-primary-container)]'
                    : 'font-semibold text-[var(--text-muted)]',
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

function MockItemRow({ title, kind, price }: { title: string; kind: string; price: string }) {
  return (
    <div className="surface-card flex items-center justify-between rounded-[16px] px-3 py-2.5">
      <div>
        <p className="text-xs font-bold text-[var(--text)]">{title}</p>
        <p className="text-[10px] text-[var(--text-subtle)]">{kind}</p>
      </div>
      <span className="text-xs font-extrabold text-[var(--primary)]">{price}</span>
    </div>
  );
}
