import { z } from 'zod';
import { SITE } from '@/config/site';

export const GitHubAssetSchema = z.object({
  id: z.number(),
  name: z.string(),
  size: z.number().nonnegative(),
  browser_download_url: z.url(),
  content_type: z.string().optional().default('application/octet-stream'),
});

export const GitHubReleaseSchema = z.object({
  id: z.number(),
  tag_name: z.string(),
  name: z.string().nullable().optional(),
  body: z.string().nullable().optional(),
  draft: z.boolean(),
  prerelease: z.boolean(),
  published_at: z.string().nullable().optional(),
  created_at: z.string(),
  html_url: z.url(),
  assets: z.array(GitHubAssetSchema),
});

export const GitHubReleasesArraySchema = z.array(GitHubReleaseSchema);

export type ReleasePlatform = 'android' | 'ios';

export interface ReleaseArtifact {
  id: number;
  platform: ReleasePlatform;
  fileName: string;
  sizeBytes: number;
  downloadUrl: string;
  checksumSha256: string | null;
  checksumFileUrl: string | null;
  signed: boolean;
}

export interface FacturaRelease {
  id: number;
  tag: string;
  version: string;
  title: string;
  notes: string;
  prerelease: boolean;
  publishedAt: string;
  htmlUrl: string;
  artifacts: ReleaseArtifact[];
}

export interface ReleasesSnapshot {
  releases: FacturaRelease[];
  fetchedAt: string;
  source: 'github-live' | 'build-snapshot' | 'client-cache' | 'fallback';
  rateLimited?: boolean;
  error?: string;
}

const CACHE_KEY = 'factura_releases_cache_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

interface CachedPayload {
  timestamp: number;
  etag?: string;
  releases: FacturaRelease[];
}

/**
 * Extrait un hash SHA-256 (64 caractères hexadécimaux) depuis les notes de release
 * pour un fichier donné ou de manière générique.
 */
export function extractSha256FromNotes(notes: string, fileName: string): string | null {
  if (!notes) return null;

  const escapedName = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Format standard sha256sum : `<hash>  <filename>` ou `<filename>: <hash>`
  const specificPatterns = [
    new RegExp(`([a-fA-F0-9]{64})\\s+\\*?${escapedName}`, 'i'),
    new RegExp(`${escapedName}[^\\n]*?([a-fA-F0-9]{64})`, 'i'),
  ];

  for (const regex of specificPatterns) {
    const match = notes.match(regex);
    if (match?.[1]) {
      return match[1].toLowerCase();
    }
  }

  // Fallback si une seule ligne SHA256 explicite est présente
  const genericMatch = notes.match(/sha-?256\s*[:=]\s*`?([a-fA-F0-9]{64})`?/i);
  return genericMatch?.[1] ? genericMatch[1].toLowerCase() : null;
}

export function normalizeGitHubReleases(
  rawList: z.infer<typeof GitHubReleasesArraySchema>,
): FacturaRelease[] {
  return rawList
    .filter((rel) => !rel.draft)
    .map((rel) => {
      const notes = rel.body ?? '';
      const artifacts: ReleaseArtifact[] = [];

      for (const asset of rel.assets) {
        const lower = asset.name.toLowerCase();
        let platform: ReleasePlatform | null = null;
        let signed = true;

        if (lower.endsWith('.apk')) {
          platform = 'android';
          signed = !lower.includes('unsigned');
        } else if (lower.endsWith('.ipa')) {
          platform = 'ios';
          signed = !lower.includes('unsigned');
        }

        if (!platform) continue;

        const checksumAsset = rel.assets.find(
          (candidate) =>
            candidate.name.toLowerCase() === `${lower}.sha256` ||
            candidate.name.toLowerCase() === `${lower}.sha256.txt`,
        );

        artifacts.push({
          id: asset.id,
          platform,
          fileName: asset.name,
          sizeBytes: asset.size,
          downloadUrl: asset.browser_download_url,
          checksumSha256: extractSha256FromNotes(notes, asset.name),
          checksumFileUrl: checksumAsset?.browser_download_url ?? null,
          signed,
        });
      }

      const publishedAt = rel.published_at ?? rel.created_at;
      const version = rel.tag_name.replace(/^v/i, '');

      return {
        id: rel.id,
        tag: rel.tag_name,
        version,
        title: rel.name?.trim() || `Factura ${rel.tag_name}`,
        notes,
        prerelease: rel.prerelease,
        publishedAt,
        htmlUrl: rel.html_url,
        artifacts,
      };
    })
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getLatestStableRelease(releases: FacturaRelease[]): FacturaRelease | null {
  return releases.find((r) => !r.prerelease) ?? null;
}

/**
 * Récupération côté build Astro (SSG) : jamais exécutée dans le navigateur.
 */
export async function fetchBuildTimeReleases(): Promise<ReleasesSnapshot> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'Factura-Web-Build',
  };

  const buildToken = typeof process !== 'undefined' ? process.env.GITHUB_TOKEN : undefined;
  if (buildToken) {
    headers.Authorization = `Bearer ${buildToken}`;
  }

  try {
    const response = await fetch(`${SITE.github.releasesApiUrl}?per_page=20`, {
      headers,
    });

    if (!response.ok) {
      return {
        releases: [],
        fetchedAt: new Date().toISOString(),
        source: 'build-snapshot',
        rateLimited: response.status === 403 || response.status === 429,
        error: `GitHub API HTTP ${response.status}`,
      };
    }

    const json: unknown = await response.json();
    const parsed = GitHubReleasesArraySchema.safeParse(json);
    if (!parsed.success) {
      return {
        releases: [],
        fetchedAt: new Date().toISOString(),
        source: 'build-snapshot',
        error: 'Réponse GitHub Releases invalide',
      };
    }

    return {
      releases: normalizeGitHubReleases(parsed.data),
      fetchedAt: new Date().toISOString(),
      source: 'build-snapshot',
    };
  } catch (err) {
    return {
      releases: [],
      fetchedAt: new Date().toISOString(),
      source: 'build-snapshot',
      error: err instanceof Error ? err.message : 'Erreur réseau au build',
    };
  }
}

/**
 * Revalidation côté client avec cache localStorage (TTL 15 min), ETag et fallback.
 */
export async function fetchClientReleases(
  fallbackSnapshot: ReleasesSnapshot,
): Promise<ReleasesSnapshot> {
  if (typeof window === 'undefined') {
    return fallbackSnapshot;
  }

  let cached: CachedPayload | null = null;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (raw) {
      cached = JSON.parse(raw) as CachedPayload;
      if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
        return {
          releases: cached.releases,
          fetchedAt: new Date(cached.timestamp).toISOString(),
          source: 'client-cache',
        };
      }
    }
  } catch {
    cached = null;
  }

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
  };
  if (cached?.etag) {
    headers['If-None-Match'] = cached.etag;
  }

  try {
    const response = await fetch(`${SITE.github.releasesApiUrl}?per_page=20`, {
      headers,
    });

    if (response.status === 304 && cached) {
      const refreshed: CachedPayload = {
        ...cached,
        timestamp: Date.now(),
      };
      try {
        window.localStorage.setItem(CACHE_KEY, JSON.stringify(refreshed));
      } catch {
        // Ignore
      }
      return {
        releases: cached.releases,
        fetchedAt: new Date().toISOString(),
        source: 'client-cache',
      };
    }

    if (!response.ok) {
      const isRateLimited = response.status === 403 || response.status === 429;
      return {
        releases: cached?.releases ?? fallbackSnapshot.releases,
        fetchedAt: fallbackSnapshot.fetchedAt,
        source: 'fallback',
        rateLimited: isRateLimited,
        error: `API GitHub indisponible (HTTP ${response.status})`,
      };
    }

    const json: unknown = await response.json();
    const parsed = GitHubReleasesArraySchema.safeParse(json);
    if (!parsed.success) {
      return {
        releases: cached?.releases ?? fallbackSnapshot.releases,
        fetchedAt: fallbackSnapshot.fetchedAt,
        source: 'fallback',
        error: 'Format de données GitHub inattendu',
      };
    }

    const releases = normalizeGitHubReleases(parsed.data);
    const etag = response.headers.get('ETag') ?? undefined;

    try {
      const toStore: CachedPayload = {
        timestamp: Date.now(),
        etag,
        releases,
      };
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(toStore));
    } catch {
      // Ignore storage quota errors
    }

    return {
      releases,
      fetchedAt: new Date().toISOString(),
      source: 'github-live',
    };
  } catch {
    return {
      releases: cached?.releases ?? fallbackSnapshot.releases,
      fetchedAt: fallbackSnapshot.fetchedAt,
      source: 'fallback',
      error: 'Connexion à GitHub impossible, affichage du dernier instantané.',
    };
  }
}
