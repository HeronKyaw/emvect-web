import { useState } from "react";
import { BlueprintFrame, SectionHeader } from "@/components/BlueprintPrimitives";
import { EngineIcon } from "@/components/EngineIcon";
import { ENGINES, type EngineCategory } from "@/data/engines";
import { cn, handleTabListKeyDown } from "@/lib/utils";

type FilterOption = "all" | EngineCategory;

const FILTERS: { id: FilterOption; label: string; count: number }[] = [
  { id: "all", label: "All Engines", count: ENGINES.length },
  {
    id: "local",
    label: "Local Daemons",
    count: ENGINES.filter((e) => e.categories.includes("local")).length,
  },
  {
    id: "embedded",
    label: "Embedded (0 MB Idle)",
    count: ENGINES.filter((e) => e.categories.includes("embedded")).length,
  },
  {
    id: "remote",
    label: "Remote / Cloud",
    count: ENGINES.filter((e) => e.categories.includes("remote")).length,
  },
];

export function EnginesSection() {
  const [filter, setFilter] = useState<FilterOption>("all");

  const visible =
    filter === "all"
      ? ENGINES
      : ENGINES.filter((e) => e.categories.includes(filter));

  return (
    <section id="engines" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sheet="SHEET 02"
          code="ENGINE COMPATIBILITY MATRIX"
          title="15 vector engines. One unified adapter."
          description="Install native binaries with one click, run zero-memory embedded stores directly on disk, or connect to managed cloud clusters using the exact same explorer and search workflow."
        />

        {/* Blueprint Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter vector engines by deployment mode"
          className="mb-8 flex flex-wrap gap-2"
        >
          {FILTERS.map((f, idx) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                role="tab"
                type="button"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => setFilter(f.id)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(e, FILTERS, idx, (next) => setFilter(next.id))
                }
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 border px-3.5 py-2 font-mono text-xs transition-colors",
                  active
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/14 text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-blueprint)] hover:text-[var(--text-primary)]",
                )}
              >
                <span>{f.label}</span>
                <span
                  className={cn(
                    "px-1.5 py-0.5 text-[10px]",
                    active
                      ? "bg-[var(--accent-primary)] text-[var(--accent-contrast)] font-semibold"
                      : "bg-[var(--bg-elevated)] text-[var(--text-muted)]",
                  )}
                >
                  {f.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Engine Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((engine) => (
            <BlueprintFrame key={engine.key} interactive className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <EngineIcon engineKey={engine.key} size="md" />
                  <div>
                    <h3 className="text-sm font-bold text-[var(--text-primary)]">
                      {engine.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {engine.runtime}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent-secondary)]">
                  {engine.port}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--border-subtle)] pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {engine.categories.map((cat) => (
                    <span
                      key={cat}
                      className={cn(
                        "border px-1.5 py-0.5 font-mono text-[10px] uppercase",
                        cat === "local" &&
                          "border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 text-[var(--accent-primary-hover)]",
                        cat === "embedded" &&
                          "border-[var(--accent-secondary)]/40 bg-[var(--accent-secondary)]/10 text-[var(--accent-secondary)]",
                        cat === "remote" &&
                          "border-[var(--accent-ai)]/40 bg-[var(--accent-ai)]/10 text-[var(--accent-ai)]",
                      )}
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {engine.protocol}
                </span>
              </div>
            </BlueprintFrame>
          ))}
        </div>
      </div>
    </section>
  );
}
