import { useEffect, useState } from "react";
import { Download, Github, Menu, Moon, Star, Sun, X } from "lucide-react";
import { EmvectMark } from "@/components/EngineIcon";
import { REPO_URL } from "@/lib/releases";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#features", label: "Subsystems", code: "01" },
  { href: "#engines", label: "Engines", code: "02" },
  { href: "#architecture", label: "Architecture", code: "03" },
  { href: "#download", label: "Download", code: "04" },
  { href: "#faq", label: "FAQ", code: "05" },
];

export function Navbar({
  theme,
  onToggleTheme,
  starsCount,
}: {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  starsCount: number | null;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const updateActive = () => {
      const scrollY = window.scrollY;
      if (scrollY < 240) {
        setActiveSection("");
        return;
      }

      // If near the bottom of the page, highlight the last section
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection(`#${sectionIds[sectionIds.length - 1]}`);
        return;
      }

      const threshold = 140;
      let current = "";
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= threshold) {
          current = `#${el.id}`;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-panel-glass)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            if (window.location.hash) {
              window.history.replaceState(
                null,
                "",
                window.location.pathname + window.location.search,
              );
            }
          }}
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)]"
        >
          <EmvectMark className="h-8 w-8 transition-transform duration-200 group-hover:scale-105" />
          <span className="text-base font-bold tracking-tight text-[var(--text-primary)]">
            Emvect
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "group relative flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[10px] transition-colors",
                    isActive
                      ? "text-[var(--accent-primary)]"
                      : "text-[var(--text-muted)] group-hover:text-[var(--accent-primary)]",
                  )}
                >
                  {item.code}
                </span>
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3 -bottom-px h-0.5 bg-[var(--accent-primary)] transition-opacity duration-200",
                    isActive ? "opacity-100" : "opacity-0",
                  )}
                />
              </a>
            );
          })}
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
            aria-label={
              starsCount !== null
                ? `Emvect on GitHub (${starsCount} stars)`
                : "Emvect on GitHub"
            }
            className="hidden h-9 items-center gap-2 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-blueprint)] hover:text-[var(--text-primary)] sm:inline-flex"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
            {starsCount !== null && (
              <span className="inline-flex items-center gap-1 border-l border-[var(--border-subtle)] pl-2 text-[11px] text-[var(--accent-secondary)]">
                <Star className="h-3 w-3 fill-current" />
                {starsCount.toLocaleString()}
              </span>
            )}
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
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between border px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "border-[var(--border-blueprint)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                      : "border-transparent text-[var(--text-secondary)] hover:border-[var(--border-subtle)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]",
                  )}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-[var(--accent-secondary)]">
                    SHEET {item.code}
                  </span>
                </a>
              );
            })}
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
