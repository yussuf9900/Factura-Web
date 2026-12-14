import * as React from 'react';
import { marked } from 'marked';
import { ExternalLink, Tag } from 'lucide-react';
import { SITE } from '@/config/site';
import { formatDateFr, formatFileSize } from '@/lib/format';
import {
  fetchClientReleases,
  type FacturaRelease,
  type ReleasesSnapshot,
} from '@/services/github-releases';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

type FilterMode = 'all' | 'stable' | 'prerelease';

function renderSafeMarkdown(md: string): string {
  if (!md.trim()) return '<p>Aucune note de publication fournie.</p>';
  const html = marked.parse(md, { async: false });
  return typeof html === 'string'
    ? html
        .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
        .replace(/on\w+="[^"]*"/gi, '')
        .replace(/href="javascript:[^"]*"/gi, 'href="#"')
    : '';
}

export function ChangelogViewer({ initialSnapshot }: { initialSnapshot: ReleasesSnapshot }) {
  const [snapshot, setSnapshot] = React.useState<ReleasesSnapshot>(initialSnapshot);
  const [filter, setFilter] = React.useState<FilterMode>('all');

  React.useEffect(() => {
    let cancelled = false;
    fetchClientReleases(initialSnapshot).then((next) => {
      if (!cancelled) setSnapshot(next);
    });
    return () => {
      cancelled = true;
    };
  }, [initialSnapshot]);

  const filtered = snapshot.releases.filter((r) => {
    if (filter === 'stable') return !r.prerelease;
    if (filter === 'prerelease') return r.prerelease;
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1"
          role="group"
          aria-label="Filtrer les versions"
        >
          {(
            [
              { id: 'all', label: 'Toutes' },
              { id: 'stable', label: 'Stables' },
              { id: 'prerelease', label: 'Préversions' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-bold transition-colors ${
                filter === item.id
                  ? 'bg-[var(--primary-container)] text-[var(--on-primary-container)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <a
          href={SITE.github.releasesHtmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
        >
          <span>Voir sur GitHub</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {filtered.length === 0 ? (
        <Card className="p-8 text-center">
          <Tag className="mx-auto h-8 w-8 text-[var(--text-subtle)]" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-extrabold text-[var(--text)]">
            Aucune version à afficher
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Les notes de publication apparaîtront automatiquement dès la première release GitHub sur{' '}
            {SITE.github.owner}/{SITE.github.appRepo}.
          </p>
        </Card>
      ) : (
        <div className="space-y-6">
          {filtered.map((release) => (
            <ReleaseCard key={release.id} release={release} />
          ))}
        </div>
      )}
    </div>
  );
}

function ReleaseCard({ release }: { release: FacturaRelease }) {
  const htmlNotes = React.useMemo(() => renderSafeMarkdown(release.notes), [release.notes]);

  return (
    <Card className="p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-base font-extrabold text-[var(--primary)]">
              {release.tag}
            </span>
            <Badge variant={release.prerelease ? 'plum' : 'jade'}>
              {release.prerelease ? 'Préversion' : 'Stable'}
            </Badge>
          </div>
          <h2 className="mt-1.5 text-xl font-extrabold text-[var(--text)]">{release.title}</h2>
        </div>
        <time
          dateTime={release.publishedAt}
          className="text-xs font-semibold text-[var(--text-subtle)]"
        >
          {formatDateFr(release.publishedAt)}
        </time>
      </div>

      <div
        className="prose prose-sm mt-4 max-w-none text-[var(--text-muted)] [&_h1]:text-base [&_h1]:font-bold [&_h2]:text-sm [&_h2]:font-bold [&_li]:my-1 [&_ul]:list-disc [&_ul]:pl-5"
        dangerouslySetInnerHTML={{ __html: htmlNotes }}
      />

      {release.artifacts.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
          {release.artifacts.map((art) => (
            <a
              key={art.id}
              href={art.downloadUrl}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-bold text-[var(--text)] hover:opacity-90"
            >
              <span>{art.fileName}</span>
              <span className="text-[var(--text-subtle)]">({formatFileSize(art.sizeBytes)})</span>
            </a>
          ))}
        </div>
      )}
    </Card>
  );
}
