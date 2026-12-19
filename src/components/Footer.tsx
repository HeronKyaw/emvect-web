import { ExternalLink, Github } from "lucide-react";
import { EmvectMark } from "@/components/EngineIcon";
import { RELEASES_URL, REPO_URL } from "@/lib/releases";

const DOC_LINKS = [
  { label: "Getting Started", href: `${REPO_URL}/blob/main/docs/getting-started.md` },
  { label: "System Architecture", href: `${REPO_URL}/blob/main/docs/architecture.md` },
  { label: "Engines & Adapters", href: `${REPO_URL}/blob/main/docs/engines-and-adapters.md` },
  { label: "Changelog", href: `${REPO_URL}/blob/main/CHANGELOG.md` },
  { label: "MIT License", href: `${REPO_URL}/blob/main/LICENSE` },
];

export function Footer({
  versionTag,
  onOpenPrivacy,
}: {
  versionTag: string;
  onOpenPrivacy?: () => void;
}) {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* CAD-style Engineering Title Block */}
        <div className="border border-[var(--border-strong)] bg-[var(--bg-canvas)]/75">
          <div className="grid divide-y divide-[var(--border-subtle)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Brand Block */}
            <div className="p-6 lg:col-span-5">
              <div className="flex items-center gap-3">
                <EmvectMark className="h-9 w-9" />
                <div>
                  <div className="text-base font-bold tracking-tight text-[var(--text-primary)]">
                    Emvect
                  </div>
                  <div className="font-mono text-[11px] text-[var(--text-muted)]">
                    NATIVE VECTOR DB STUDIO
                  </div>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-[var(--text-secondary)]">
                Open-source desktop runtime supervisor, multi-engine explorer, search
                playground, and 2D/3D vector visualizer built with Tauri v2, Rust, and React 19.
              </p>
            </div>

            {/* Middle Links */}
            <div className="p-6 lg:col-span-4">
              <div className="mb-3 font-mono text-[10px] tracking-widest uppercase text-[var(--text-muted)]">
                DOCUMENTATION &amp; LINKS
              </div>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                {DOC_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={RELEASES_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                  >
                    All Releases
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy"
                    onClick={(e) => {
                      if (onOpenPrivacy) {
                        e.preventDefault();
                        onOpenPrivacy();
                      }
                    }}
                    className="inline-flex items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                  >
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            {/* Right CAD Metadata Grid */}
            <div className="grid grid-cols-2 divide-x divide-y divide-[var(--border-subtle)] font-mono text-[10px] lg:col-span-3">
              <div className="p-3.5">
                <div className="text-[var(--text-muted)]">DWG NO.</div>
                <div className="mt-1 font-semibold text-[var(--text-primary)]">EMVECT-001</div>
              </div>
              <div className="p-3.5">
                <div className="text-[var(--text-muted)]">REVISION</div>
                <div className="mt-1 font-semibold text-[var(--accent-primary)]">{versionTag}</div>
              </div>
              <div className="p-3.5">
                <div className="text-[var(--text-muted)]">LICENSE</div>
                <div className="mt-1 font-semibold text-[var(--text-primary)]">MIT OPEN</div>
              </div>
              <div className="p-3.5">
                <div className="text-[var(--text-muted)]">TELEMETRY</div>
                <div className="mt-1 font-semibold text-[var(--status-running)]">ZERO</div>
              </div>
            </div>
          </div>

          {/* Bottom Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-6 py-3 font-mono text-[11px] text-[var(--text-muted)]">
            <span>
              Engineered by{" "}
              <a
                href="https://wunnakyaw.dev"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-primary)] underline decoration-dashed underline-offset-4 hover:text-[var(--accent-primary)]"
              >
                Wunna Kyaw (wunnakyaw.dev)
                <ExternalLink className="h-3 w-3" />
              </a>
            </span>

            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <Github className="h-3.5 w-3.5" />
              HeronKyaw/emvect
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
