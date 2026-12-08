import { useEffect, useRef, type ReactNode } from "react";
import { Calendar, ExternalLink, FileText, Tag, X } from "lucide-react";
import {
  formatReleaseDate,
  RELEASES_URL,
  type ParsedRelease,
} from "@/lib/releases";

function renderInlineMarkdown(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={keyIdx++} className="font-semibold text-[var(--text-primary)]">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={keyIdx++}
          className="border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--accent-secondary)]"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("[")) {
      const linkMatch = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/.exec(token);
      if (linkMatch) {
        nodes.push(
          <a
            key={keyIdx++}
            href={linkMatch[2]}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--accent-secondary)] underline decoration-dashed underline-offset-4 hover:text-[var(--accent-primary-hover)]"
          >
            {linkMatch[1]}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

interface ParsedSection {
  heading?: string;
  items: string[];
  paragraphs: string[];
}

function parseReleaseNotes(rawBody: string): ParsedSection[] {
  const lines = rawBody.replace(/\r\n/g, "\n").split("\n");
  const sections: ParsedSection[] = [];
  let current: ParsedSection = { items: [], paragraphs: [] };

  const pushCurrent = () => {
    if (current.heading || current.items.length > 0 || current.paragraphs.length > 0) {
      sections.push(current);
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line === "---" || line === "***") continue;

    // Stop before automated installer/checksum boilerplate tables if present
    if (/^#{2,3}\s+(installers|downloads|checksums|sha-?256|assets)/i.test(line)) {
      break;
    }

    const headingMatch = /^#{1,4}\s+(.+)$/.exec(line);
    if (headingMatch) {
      pushCurrent();
      current = { heading: headingMatch[1].trim(), items: [], paragraphs: [] };
      continue;
    }

    const bulletMatch = /^[-*]\s+(.+)$/.exec(line);
    if (bulletMatch) {
      current.items.push(bulletMatch[1].trim());
      continue;
    }

    current.paragraphs.push(line);
  }

  pushCurrent();
  return sections;
}

export function ReleaseNotesModal({
  open,
  onClose,
  release,
}: {
  open: boolean;
  onClose: () => void;
  release: ParsedRelease;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const sections = parseReleaseNotes(release.body);
  const publishedDate = formatReleaseDate(release.publishedAt);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-labelledby="release-notes-title"
      className="blueprint-dialog m-auto w-[min(92vw,44rem)] max-h-[85dvh] overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-2xl"
    >
      <div className="flex max-h-[85dvh] flex-col">
        {/* Top Blueprint Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--border-blueprint)] bg-[var(--bg-surface)] text-[var(--accent-primary)]">
              <FileText className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="release-notes-title"
                  className="truncate text-sm font-bold text-[var(--text-primary)] sm:text-base"
                >
                  What&apos;s New in {release.tag}
                </h2>
                {release.prerelease ? (
                  <span className="border border-[var(--status-starting)]/40 bg-[var(--status-starting)]/12 px-1.5 py-0.5 font-mono text-[10px] text-[var(--status-starting)]">
                    PRE-RELEASE
                  </span>
                ) : (
                  <span className="border border-[var(--status-running)]/40 bg-[var(--status-running)]/12 px-1.5 py-0.5 font-mono text-[10px] text-[var(--status-running)]">
                    STABLE
                  </span>
                )}
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-3 font-mono text-[10px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1">
                  <Tag className="h-3 w-3 text-[var(--accent-secondary)]" />
                  {release.name}
                </span>
                {publishedDate && (
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-[var(--accent-primary)]" />
                    {publishedDate}
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close release notes"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Release Notes Content */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {sections.length === 0 ? (
            <p>
              Full release details and SHA-256 verification digests are published on GitHub
              Releases.
            </p>
          ) : (
            sections.map((section, idx) => (
              <div key={`${section.heading ?? "sec"}-${idx}`} className="space-y-2.5">
                {section.heading && (
                  <h3 className="flex items-center gap-2 border-b border-dashed border-[var(--border-subtle)] pb-1.5 font-mono text-xs font-semibold tracking-wider uppercase text-[var(--accent-primary)]">
                    <span>//</span>
                    <span>{section.heading}</span>
                  </h3>
                )}

                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-xs leading-relaxed sm:text-sm">
                    {renderInlineMarkdown(p)}
                  </p>
                ))}

                {section.items.length > 0 && (
                  <ul className="space-y-2">
                    {section.items.map((item, iIdx) => (
                      <li
                        key={iIdx}
                        className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-[13px]"
                      >
                        <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--accent-primary)]" />
                        <span>{renderInlineMarkdown(item)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-5 py-3">
          <a
            href={release.htmlUrl || RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-secondary)] underline decoration-dashed underline-offset-4 hover:text-[var(--accent-primary-hover)]"
          >
            View full release on GitHub
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer bg-[var(--accent-primary)] px-4 py-1.5 font-mono text-xs font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-primary-hover)]"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
