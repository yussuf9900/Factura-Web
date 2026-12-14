import { describe, it, expect } from 'vitest';
import { formatDateFr, formatFileSize } from '@/lib/format';
import { detectUserPlatform } from '@/lib/platform';

describe('format helpers', () => {
  it('formate les tailles de fichiers en unités françaises', () => {
    expect(formatFileSize(512)).toBe('512 o');
    expect(formatFileSize(1536)).toBe('1,50 Ko');
    expect(formatFileSize(24 * 1024 * 1024)).toBe('24,0 Mo');
  });

  it('formate une date ISO en français', () => {
    expect(formatDateFr('2026-12-14T12:00:00Z')).toContain('2026');
  });
});

describe('platform detection', () => {
  it('détecte Android', () => {
    const info = detectUserPlatform('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36');
    expect(info.id).toBe('android');
  });

  it('détecte iOS', () => {
    const info = detectUserPlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)');
    expect(info.id).toBe('ios');
  });

  it('retourne other sur desktop', () => {
    const info = detectUserPlatform('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36');
    expect(info.id).toBe('other');
  });
});
