import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  extractSha256FromNotes,
  fetchClientReleases,
  getLatestStableRelease,
  normalizeGitHubReleases,
  type ReleasesSnapshot,
} from '@/services/github-releases';

const SAMPLE_HASH = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

describe('github-releases service', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it('extrait un SHA-256 spécifique au nom du fichier depuis les notes', () => {
    const notes = `
## Checksums
${SAMPLE_HASH}  factura-v1.0.0-android.apk
    `;
    expect(extractSha256FromNotes(notes, 'factura-v1.0.0-android.apk')).toBe(SAMPLE_HASH);
  });

  it('normalise les releases en filtrant les brouillons et en triant par date', () => {
    const normalized = normalizeGitHubReleases([
      {
        id: 1,
        tag_name: 'v1.0.0-beta.1',
        name: 'Beta 1',
        body: 'Test',
        draft: false,
        prerelease: true,
        published_at: '2026-12-01T10:00:00Z',
        created_at: '2026-12-01T09:00:00Z',
        html_url: 'https://github.com/yussuf9900/Factura/releases/tag/v1.0.0-beta.1',
        assets: [
          {
            id: 10,
            name: 'factura-v1.0.0-beta.1-ios-unsigned.ipa',
            size: 12_000_000,
            browser_download_url:
              'https://github.com/yussuf9900/Factura/releases/download/v1.0.0-beta.1/factura.ipa',
            content_type: 'application/octet-stream',
          },
        ],
      },
      {
        id: 2,
        tag_name: 'v1.0.0',
        name: 'Factura 1.0.0',
        body: `SHA-256: ${SAMPLE_HASH}`,
        draft: false,
        prerelease: false,
        published_at: '2026-12-10T10:00:00Z',
        created_at: '2026-12-10T09:00:00Z',
        html_url: 'https://github.com/yussuf9900/Factura/releases/tag/v1.0.0',
        assets: [
          {
            id: 11,
            name: 'factura-v1.0.0.apk',
            size: 24_500_000,
            browser_download_url:
              'https://github.com/yussuf9900/Factura/releases/download/v1.0.0/factura.apk',
            content_type: 'application/vnd.android.package-archive',
          },
        ],
      },
      {
        id: 3,
        tag_name: 'v1.1.0-draft',
        name: 'Draft',
        body: null,
        draft: true,
        prerelease: false,
        published_at: null,
        created_at: '2026-12-12T09:00:00Z',
        html_url: 'https://github.com/yussuf9900/Factura/releases/tag/v1.1.0-draft',
        assets: [],
      },
    ]);

    expect(normalized).toHaveLength(2);
    expect(normalized[0]?.tag).toBe('v1.0.0');
    expect(normalized[0]?.artifacts[0]?.platform).toBe('android');
    expect(normalized[0]?.artifacts[0]?.checksumSha256).toBe(SAMPLE_HASH);
    expect(normalized[1]?.artifacts[0]?.platform).toBe('ios');
    expect(normalized[1]?.artifacts[0]?.signed).toBe(false);
    expect(getLatestStableRelease(normalized)?.tag).toBe('v1.0.0');
  });

  it('bascule sur le fallback snapshot en cas de rate-limit HTTP 403', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('rate limit', { status: 403 }));

    const fallback: ReleasesSnapshot = {
      releases: [],
      fetchedAt: '2026-12-14T12:00:00Z',
      source: 'build-snapshot',
    };

    const result = await fetchClientReleases(fallback);
    expect(result.source).toBe('fallback');
    expect(result.rateLimited).toBe(true);
    expect(result.error).toContain('403');
  });
});
