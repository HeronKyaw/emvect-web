import { useState } from "react";
import { Download, Github, Menu, Moon, Sun, X } from "lucide-react";
import { EmvectMark } from "@/components/EngineIcon";
import { REPO_URL } from "@/lib/releases";

const NAV_LINKS = [
  { href: "#features", label: "Subsystems", code: "02" },
  { href: "#engines", label: "Engines", code: "03" },
  { href: "#architecture", label: "Architecture", code: "04" },
  { href: "#download", label: "Download", code: "05" },
];

export function Navbar({
  theme,
  onToggleTheme,
  versionTag,
}: {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  versionTag: string;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-panel-glass)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand + Version Blueprint Tag */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)]"
        >
          <EmvectMark className="h-8 w-8 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex items-center gap-2.5">
            <span className="text-base font-bold tracking-tight text-[var(--text-primary)]">
              Emvect
            </span>
            <span className="hidden border border-[var(--border-blueprint)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[var(--accent-secondary)] sm:inline-block">
              {versionTag}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <span className="font-mono text-[10px] text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-primary)]">
                {item.code}
              </span>
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to Light Vellum blueprint mode"
                : "Switch to Deep Harbor dark blueprint mode"
            }
            title={theme === "dark" ? "Light Vellum mode" : "Dark Blueprint mode"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-blueprint)] hover:text-[var(--text-primary)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Emvect on GitHub"
            className="hidden h-9 items-center gap-2 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-blueprint)] hover:text-[var(--text-primary)] sm:inline-flex"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href="#download"
            className="hidden h-9 items-center gap-2 bg-[var(--accent-primary)] px-3.5 text-xs font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-primary-hover)] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border border-transparent px-3 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--border-subtle)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-[var(--accent-secondary)]">
                  SHEET {item.code}
                </span>
              </a>
            ))}
          </nav>
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-dashed border-[var(--border-subtle)] pt-3">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-2 font-mono text-xs text-[var(--text-primary)]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href="#download"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 bg-[var(--accent-primary)] py-2 text-xs font-semibold text-[var(--accent-contrast)]"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
