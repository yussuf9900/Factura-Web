import * as React from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  ExternalLink,
  History,
  Info,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { SITE } from '@/config/site';
import { formatDateFr, formatFileSize } from '@/lib/format';
import { detectUserPlatform, type PlatformInfo } from '@/lib/platform';
import {
  fetchClientReleases,
  getLatestStableRelease,
  type FacturaRelease,
  type ReleaseArtifact,
  type ReleasesSnapshot,
} from '@/services/github-releases';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function DownloadPortal({ initialSnapshot }: { initialSnapshot: ReleasesSnapshot }) {
  const [snapshot, setSnapshot] = React.useState<ReleasesSnapshot>(initialSnapshot);
  const [platform, setPlatform] = React.useState<PlatformInfo>({
    id: 'other',
    label: 'Détection en cours…',
    installNote: '',
  });
  const [selectedPlatform, setSelectedPlatform] = React.useState<'android' | 'ios'>('android');
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [copiedHash, setCopiedHash] = React.useState<string | null>(null);

  React.useEffect(() => {
    const detected = detectUserPlatform(window.navigator.userAgent);
    setPlatform(detected);
    if (detected.id === 'ios') {
      setSelectedPlatform('ios');
    } else {
      setSelectedPlatform('android');
    }

    let cancelled = false;
    setIsRefreshing(true);
    fetchClientReleases(initialSnapshot)
      .then((next) => {
        if (!cancelled) {
          setSnapshot(next);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsRefreshing(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [initialSnapshot]);

  const latestStable = getLatestStableRelease(snapshot.releases);
  const activeRelease = latestStable ?? snapshot.releases[0] ?? null;

  const androidArtifact = activeRelease?.artifacts.find((a) => a.platform === 'android') ?? null;
  const iosArtifact = activeRelease?.artifacts.find((a) => a.platform === 'ios') ?? null;

  const displayedArtifact: ReleaseArtifact | null =
    selectedPlatform === 'ios' ? iosArtifact : androidArtifact;

  const olderReleases = activeRelease
    ? snapshot.releases.filter((r) => r.id !== activeRelease.id)
    : [];

  const handleCopySha = async (hash: string) => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopiedHash(hash);
      setTimeout(() => setCopiedHash(null), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="space-y-10">
      {/* Bandeau détection plateforme + statut API */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-[var(--border)] bg-[var(--surface)] px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--tone-cobalt-tint)] text-[var(--tone-cobalt-ink)]">
            <Smartphone className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold text-[var(--text)]">
              Plateforme détectée : {platform.label}
            </p>
            <p className="text-xs text-[var(--text-muted)]">{platform.installNote}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--text-subtle)]">
          {isRefreshing && (
            <span className="inline-flex items-center gap-1.5">
              <RefreshCw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              Vérification GitHub…
            </span>
          )}
          {!isRefreshing && snapshot.source === 'github-live' && (
            <Badge variant="jade">Synchronisé avec GitHub Releases</Badge>
          )}
          {!isRefreshing && snapshot.source === 'client-cache' && (
            <Badge variant="outline">Cache local actif</Badge>
          )}
          {!isRefreshing && snapshot.source === 'fallback' && (
            <Badge variant="plum">Mode secours (instantané local)</Badge>
          )}
        </div>
      </div>

      {/* Alerte rate-limit ou erreur réseau */}
      {snapshot.error && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-[18px] border border-[var(--border)] bg-[var(--tone-plum-tint)] p-4 text-sm text-[var(--tone-plum-ink)]"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-bold">
              {snapshot.rateLimited
                ? 'Limite de requêtes GitHub atteinte temporairement'
                : 'Synchronisation GitHub indisponible'}
            </p>
            <p className="mt-0.5 text-xs opacity-90">
              {snapshot.error}. Vous pouvez consulter directement la{' '}
              <a
                href={SITE.github.releasesHtmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                page GitHub Releases
              </a>
              .
            </p>
          </div>
        </div>
      )}

      {/* Cas : aucune release publiée */}
      {!activeRelease ? (
        <Card className="p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--tone-cobalt-tint)] text-[var(--tone-cobalt-ink)]">
            <Info className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-xl font-extrabold text-[var(--text)]">
            Aucune release publiée pour le moment
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-[var(--text-muted)]">
            Le dépôt{' '}
            <strong>
              {SITE.github.owner}/{SITE.github.appRepo}
            </strong>{' '}
            ne contient pas encore de fichier de distribution publié dans GitHub Releases. Dès
            qu’une version sera taguée, les binaires Android (.apk) et iOS (.ipa) apparaîtront
            automatiquement ici.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={SITE.github.releasesHtmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-[15px] bg-[var(--primary)] px-5 text-sm font-bold text-[var(--on-primary)]"
            >
              <span>Voir GitHub Releases</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SITE.github.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-[15px] border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-sm font-bold text-[var(--text)]"
            >
              <span>Code source Flutter</span>
            </a>
          </div>
        </Card>
      ) : (
        /* Carte principale de téléchargement */
        <Card className="p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-6 md:flex-row md:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={activeRelease.prerelease ? 'plum' : 'jade'}>
                  {activeRelease.prerelease ? 'Préversion' : 'Dernière version stable'}
                </Badge>
                <span className="font-mono text-sm font-bold text-[var(--text-muted)]">
                  {activeRelease.tag}
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--text)]">
                {activeRelease.title}
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Publiée le {formatDateFr(activeRelease.publishedAt)}
              </p>
            </div>

            {/* Sélecteur de plateforme vérifiée */}
            <div
              className="inline-flex rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-1"
              role="group"
              aria-label="Choisir la plateforme"
            >
              <button
                type="button"
                onClick={() => setSelectedPlatform('android')}
                className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-bold transition-colors ${
                  selectedPlatform === 'android'
                    ? 'bg-[var(--surface)] text-[var(--text)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                Android (.apk)
              </button>
              <button
                type="button"
                onClick={() => setSelectedPlatform('ios')}
                className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-bold transition-colors ${
                  selectedPlatform === 'ios'
                    ? 'bg-[var(--surface)] text-[var(--text)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                iOS (.ipa)
              </button>
            </div>
          </div>

          {/* Détails de l'artefact sélectionné */}
          {displayedArtifact ? (
            <div className="mt-6 space-y-6">
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <p className="font-mono text-sm font-bold text-[var(--text)]">
                    {displayedArtifact.fileName}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Taille : {formatFileSize(displayedArtifact.sizeBytes)} •{' '}
                    {displayedArtifact.signed
                      ? 'Paquet signé'
                      : 'Paquet non signé (sideloading requis)'}
                  </p>
                </div>
                <a
                  href={displayedArtifact.downloadUrl}
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-[15px] bg-[var(--primary)] px-6 text-sm font-bold text-[var(--on-primary)] transition-opacity hover:opacity-92"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Télécharger pour {selectedPlatform === 'android' ? 'Android' : 'iOS'}</span>
                </a>
              </div>

              {/* Checksum SHA-256 */}
              {(displayedArtifact.checksumSha256 || displayedArtifact.checksumFileUrl) && (
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/60 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text)]">
                      <ShieldCheck className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                      Vérification d’intégrité (SHA-256)
                    </span>
                    {displayedArtifact.checksumFileUrl && (
                      <a
                        href={displayedArtifact.checksumFileUrl}
                        className="text-xs font-semibold text-[var(--primary)] underline"
                      >
                        Télécharger .sha256
                      </a>
                    )}
                  </div>
                  {displayedArtifact.checksumSha256 && (
                    <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-[var(--surface)] px-3 py-2">
                      <code className="overflow-x-auto text-xs text-[var(--text-muted)]">
                        {displayedArtifact.checksumSha256}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopySha(displayedArtifact.checksumSha256!)}
                        aria-label="Copier le hash SHA-256"
                      >
                        {copiedHash === displayedArtifact.checksumSha256 ? (
                          <Check className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {/* Instructions d'installation contextuelles */}
              <InstallInstructions platform={selectedPlatform} />
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-5 text-sm text-[var(--text-muted)]">
              Aucun fichier <strong>{selectedPlatform === 'android' ? '.apk' : '.ipa'}</strong>{' '}
              n’est attaché à la release <strong>{activeRelease.tag}</strong>.
            </div>
          )}
        </Card>
      )}

      {/* Anciennes versions */}
      {olderReleases.length > 0 && (
        <section aria-labelledby="older-releases-heading" className="space-y-4">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
            <h2 id="older-releases-heading" className="text-xl font-extrabold text-[var(--text)]">
              Versions précédentes
            </h2>
          </div>
          <div className="space-y-3">
            {olderReleases.map((rel) => (
              <OlderReleaseRow key={rel.id} release={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function InstallInstructions({ platform }: { platform: 'android' | 'ios' }) {
  if (platform === 'android') {
    return (
      <div className="rounded-2xl border border-[var(--border)] p-5">
        <h3 className="text-sm font-extrabold text-[var(--text)]">
          Instructions d’installation (Android)
        </h3>
        <ol className="mt-3 list-inside list-decimal space-y-1.5 text-sm text-[var(--text-muted)]">
          <li>
            Téléchargez le fichier <code>.apk</code> sur votre appareil Android.
          </li>
          <li>Ouvrez le fichier depuis vos notifications ou l’application Fichiers.</li>
          <li>
            Si Android le demande, autorisez l’installation depuis cette source dans les paramètres.
          </li>
          <li>Lancez Factura : vos données restent 100 % locales sur l’appareil.</li>
        </ol>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[var(--border)] p-5">
      <h3 className="text-sm font-extrabold text-[var(--text)]">
        Instructions d’installation (iOS sans App Store)
      </h3>
      <p className="mt-2 text-xs text-[var(--text-muted)]">
        Ce fichier <code>.ipa</code> est compilé sans signature Apple Developer. Sur iPhone/iPad,
        utilisez un outil de sideloading gratuit :
      </p>
      <ol className="mt-3 list-inside list-decimal space-y-1.5 text-sm text-[var(--text-muted)]">
        <li>
          Téléchargez le fichier <code>.ipa</code>.
        </li>
        <li>
          Installez-le sur votre iPhone via <strong>AltStore</strong>, <strong>SideStore</strong> ou{' '}
          <strong>Sideloadly</strong> avec votre identifiant Apple gratuit.
        </li>
        <li>
          Faites confiance au profil dans <em>Réglages → Général → VPN et gestion de l’appareil</em>
          .
        </li>
      </ol>
    </div>
  );
}

function OlderReleaseRow({ release }: { release: FacturaRelease }) {
  return (
    <div className="surface-card flex flex-col justify-between gap-4 rounded-[18px] p-4 sm:flex-row sm:items-center">
      <div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm font-extrabold text-[var(--text)]">{release.tag}</span>
          <Badge variant={release.prerelease ? 'plum' : 'outline'}>
            {release.prerelease ? 'Préversion' : 'Stable'}
          </Badge>
        </div>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Publiée le {formatDateFr(release.publishedAt)}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {release.artifacts.map((art) => (
          <a
            key={art.id}
            href={art.downloadUrl}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-muted)] px-3 text-xs font-bold text-[var(--text)] hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {art.platform === 'android' ? 'APK' : 'IPA'} ({formatFileSize(art.sizeBytes)})
            </span>
          </a>
        ))}
        <a
          href={release.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center gap-1 rounded-xl px-3 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text)]"
        >
          <span>Notes</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
