import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
  ExternalLink,
  HelpCircle,
  Laptop,
  MessageSquare,
} from "lucide-react";
import {
  BlueprintFrame,
  CopyCommand,
  SectionHeader,
} from "@/components/BlueprintPrimitives";
import { FAQ_CATEGORIES, FAQ_ITEMS, type FaqCategory } from "@/data/faq";
import { REPO_URL, type VisitorOS } from "@/lib/releases";
import { cn, handleTabListKeyDown } from "@/lib/utils";

export function FaqSection({ visitorOS }: { visitorOS: VisitorOS }) {
  const [category, setCategory] = useState<FaqCategory>("all");
  const [allExpanded, setAllExpanded] = useState(false);
  const accordionRef = useRef<HTMLDivElement>(null);

  const isMac = visitorOS === "macos-arm" || visitorOS === "macos-intel";
  const visibleItems =
    category === "all"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === category);

  const syncExpandAllState = useCallback(() => {
    const container = accordionRef.current;
    if (!container) return;
    const detailsList = Array.from(container.querySelectorAll<HTMLDetailsElement>("details"));
    setAllExpanded(detailsList.length > 0 && detailsList.every((d) => d.open));
  }, []);

  useEffect(() => {
    syncExpandAllState();
  }, [category, syncExpandAllState]);

  // Open target FAQ item when deep-linked (e.g. #faq-macos-install from the Download card)
  useEffect(() => {
    const openFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (!hash) return;
      const targetItem = FAQ_ITEMS.find((item) => item.id === hash);
      if (!targetItem) return;

      setCategory("all");
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el instanceof HTMLDetailsElement) {
          el.open = true;
          syncExpandAllState();
        }
      });
    };

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [syncExpandAllState]);

  const handleToggleAll = () => {
    const container = accordionRef.current;
    if (!container) return;
    const nextOpen = !allExpanded;
    for (const details of container.querySelectorAll<HTMLDetailsElement>("details")) {
      details.open = nextOpen;
    }
    setAllExpanded(nextOpen);
  };

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sheet="SHEET 05"
          code="FIELD MANUAL & FAQ"
          headingId="faq-heading"
          title="Installation guides & common questions"
          description="Step-by-step help for installing unsigned community builds on macOS, Windows, and Linux—plus answers on zero-Docker runtimes, storage, and security."
        />

        {/* Controls Bar: Category Filter + Expand/Collapse All */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
          <div
            role="tablist"
            aria-label="Filter FAQ by topic"
            className="flex flex-wrap items-center gap-1 font-mono text-[11px]"
          >
            {FAQ_CATEGORIES.map((tab, idx) => {
              const selected = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setCategory(tab.id)}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(
                      e,
                      FAQ_CATEGORIES.map((c) => c.id),
                      idx,
                      setCategory,
                    )
                  }
                  className={cn(
                    "cursor-pointer px-2.5 py-1.5 transition-colors",
                    selected
                      ? "bg-[var(--accent-primary)] font-semibold text-[var(--accent-contrast)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            aria-expanded={allExpanded}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-blueprint)] hover:text-[var(--text-primary)]"
          >
            {allExpanded ? (
              <>
                <ChevronsDownUp className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                Collapse all
              </>
            ) : (
              <>
                <ChevronsUpDown className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                Expand all
              </>
            )}
          </button>
        </div>

        {/* Native <details> Accordion Stack */}
        <div ref={accordionRef} className="faq-accordion space-y-3">
          {visibleItems.map((item) => {
            const isMacGuide = item.id === "faq-macos-install";
            return (
              <BlueprintFrame
                key={item.id}
                accentCorners={isMacGuide && isMac}
                className="overflow-hidden"
              >
                <details
                  id={item.id}
                  open={item.defaultOpen}
                  onToggle={syncExpandAllState}
                  className="scroll-mt-24"
                >
                  <summary className="group flex cursor-pointer select-none items-start gap-3 px-4 py-4 transition-colors hover:bg-[var(--bg-elevated)]/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent-primary)] sm:items-center sm:px-5">
                    <ChevronDown
                      aria-hidden="true"
                      className="faq-chevron mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)] sm:mt-0"
                    />
                    <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1.5">
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {item.code}
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-primary)] sm:text-[15px]">
                        {item.question}
                      </span>
                      {item.featuredBadge && (
                        <span className="inline-flex items-center gap-1 border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/12 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-primary)]">
                          <Laptop className="h-3 w-3" />
                          {isMac ? "DETECTED: MACOS" : item.featuredBadge}
                        </span>
                      )}
                    </span>
                    <span className="hidden shrink-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase text-[var(--text-muted)] sm:inline-block">
                      {item.categoryLabel}
                    </span>
                  </summary>

                  <div className="border-t border-dashed border-[var(--border-subtle)] bg-[var(--bg-canvas)]/45 px-4 py-5 sm:px-6">
                    <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}

                      {item.steps && (
                        <ol className="mt-4 space-y-3 pt-1">
                          {item.steps.map((step) => (
                            <li
                              key={step.title}
                              className="border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 p-3.5"
                            >
                              <div className="text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                                {step.title}
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                                {step.detail}
                              </p>
                              {step.command && (
                                <CopyCommand
                                  command={step.command}
                                  label={step.commandLabel}
                                />
                              )}
                            </li>
                          ))}
                        </ol>
                      )}

                      {item.command && (
                        <CopyCommand
                          command={item.command}
                          label={item.commandLabel}
                        />
                      )}

                      {item.note && (
                        <div className="mt-4 border border-dashed border-[var(--border-blueprint)] bg-[var(--bg-surface)]/80 p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--status-starting)]">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            {item.note.title}
                          </div>
                          <p>{item.note.body}</p>
                        </div>
                      )}

                      {item.link && (
                        <div className="pt-1">
                          <a
                            href={item.link.href}
                            target={item.link.external ? "_blank" : undefined}
                            rel={item.link.external ? "noreferrer" : undefined}
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-secondary)] underline decoration-dashed underline-offset-4 hover:text-[var(--accent-primary-hover)]"
                          >
                            {item.link.label}
                            {item.link.external && <ExternalLink className="h-3 w-3" />}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </details>
              </BlueprintFrame>
            );
          })}
        </div>

        {/* Bottom Support Strip */}
        <BlueprintFrame className="mt-6 p-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)]">
              <HelpCircle className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
              <span>
                Still running into an install issue or have a question about a specific engine?
              </span>
            </div>
            <a
              href={`${REPO_URL}/issues`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
            >
              <MessageSquare className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              Open a GitHub Issue
              <ExternalLink className="h-3 w-3 text-[var(--text-muted)]" />
            </a>
          </div>
        </BlueprintFrame>
      </div>
    </section>
  );
}
