import { useState } from "react";
import { Compass, Search, SlidersHorizontal, X } from "lucide-react";
import { BlueprintFrame, SectionHeader } from "@/components/BlueprintPrimitives";
import { EngineIcon } from "@/components/EngineIcon";
import {
  DISTANCE_METRICS,
  EMBEDDING_DIMENSIONS,
  ENGINES,
  ENGINE_WORKLOAD_PICKS,
  type EngineCategory,
  type OsPlatform,
} from "@/data/engines";
import { cn, handleTabListKeyDown } from "@/lib/utils";

type FilterOption = "all" | EngineCategory;
type OsFilterOption = "all" | OsPlatform;
type HelperTab = "picker" | "dimensions";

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

const OS_FILTERS: { id: OsFilterOption; label: string }[] = [
  { id: "all", label: "All OS" },
  { id: "win", label: "Windows" },
  { id: "mac", label: "macOS" },
  { id: "linux", label: "Linux" },
];

const OS_BADGE_LABELS: Record<OsPlatform, string> = {
  win: "WIN",
  mac: "MAC",
  linux: "LINUX",
};

export function EnginesSection() {
  const [filter, setFilter] = useState<FilterOption>("all");
  const [osFilter, setOsFilter] = useState<OsFilterOption>("all");
  const [query, setQuery] = useState("");
  const [helperTab, setHelperTab] = useState<HelperTab>("picker");
  const [selectedWorkloadId, setSelectedWorkloadId] = useState<
    (typeof ENGINE_WORKLOAD_PICKS)[number]["id"]
  >("rag-hnsw");
  const [selectedDim, setSelectedDim] = useState<number>(768);

  const normalizedQuery = query.trim().toLowerCase();

  const visible = ENGINES.filter((engine) => {
    if (filter !== "all" && !engine.categories.includes(filter)) {
      return false;
    }
    if (osFilter !== "all") {
      // Remote-only engines work on every OS; local/embedded filter by localOS
      const supportsOS =
        engine.localOS.includes(osFilter) ||
        (engine.localOS.length === 0 && engine.categories.includes("remote"));
      if (!supportsOS) return false;
    }
    if (normalizedQuery) {
      const haystack = `${engine.name} ${engine.runtime} ${engine.protocol} ${engine.highlight ?? ""}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }
    return true;
  });

  const activeWorkload =
    ENGINE_WORKLOAD_PICKS.find((w) => w.id === selectedWorkloadId) ??
    ENGINE_WORKLOAD_PICKS[0];
  const recommendedEngines = activeWorkload.engineKeys
    .map((key) => ENGINES.find((e) => e.key === key))
    .filter((e): e is (typeof ENGINES)[number] => Boolean(e));

  const activeDimPreset =
    EMBEDDING_DIMENSIONS.find((d) => d.dim === selectedDim) ??
    EMBEDDING_DIMENSIONS[1];

  return (
    <section id="engines" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sheet="SHEET 02"
          code="ENGINE COMPATIBILITY MATRIX"
          title="15 vector engines. One unified adapter."
          description="Install native binaries with one click, run zero-memory embedded stores directly on disk, or connect to managed cloud clusters using the exact same explorer and search workflow."
        />

        {/* Blueprint Filter + OS + Search Bar */}
        <div className="mb-8 flex flex-col gap-3 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter vector engines by deployment mode"
            className="flex flex-wrap gap-1.5"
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
                    "inline-flex cursor-pointer items-center gap-2 border px-3 py-1.5 font-mono text-xs transition-colors",
                    active
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/14 text-[var(--text-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-blueprint)] hover:text-[var(--text-primary)]",
                  )}
                >
                  <span>{f.label}</span>
                  <span
                    className={cn(
                      "px-1.5 py-0.5 text-[10px]",
                      active
                        ? "bg-[var(--accent-primary)] font-semibold text-[var(--accent-contrast)]"
                        : "bg-[var(--bg-elevated)] text-[var(--text-muted)]",
                    )}
                  >
                    {f.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* OS Filter */}
            <div
              role="group"
              aria-label="Filter engines by operating system"
              className="inline-flex border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5 font-mono text-[10px]"
            >
              {OS_FILTERS.map((o) => {
                const active = osFilter === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setOsFilter(o.id)}
                    className={cn(
                      "cursor-pointer px-2 py-1 transition-colors",
                      active
                        ? "bg-[var(--accent-secondary)] font-semibold text-[var(--accent-contrast)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
                    )}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative flex-1 sm:w-52 sm:flex-none">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter engines..."
                aria-label="Filter vector engines by name or protocol"
                className="w-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-1.5 pr-7 pl-8 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear engine search"
                  className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Engine Grid */}
        {visible.length === 0 ? (
          <BlueprintFrame className="p-8 text-center">
            <p className="font-mono text-xs text-[var(--text-secondary)]">
              No vector engines match &ldquo;{query}&rdquo; with the current filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter("all");
                setOsFilter("all");
                setQuery("");
              }}
              className="mt-3 cursor-pointer border border-[var(--border-blueprint)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-xs text-[var(--accent-secondary)] hover:border-[var(--accent-primary)]"
            >
              Reset filters
            </button>
          </BlueprintFrame>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((engine) => (
              <BlueprintFrame key={engine.key} interactive className="flex flex-col p-4">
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

                {/* OS Compatibility Badges */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1 font-mono text-[9.5px]">
                    {engine.localOS.length > 0 ? (
                      <>
                        <span className="text-[var(--text-muted)]">LOCAL:</span>
                        {(["win", "mac", "linux"] as const).map((os) => {
                          const supported = engine.localOS.includes(os);
                          return (
                            <span
                              key={os}
                              title={
                                supported
                                  ? `${engine.name} local runtime supported on ${OS_BADGE_LABELS[os]}`
                                  : `Remote connection only on ${OS_BADGE_LABELS[os]}`
                              }
                              className={cn(
                                "border px-1.5 py-0.5",
                                supported
                                  ? "border-[var(--border-blueprint)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                                  : "border-dashed border-[var(--border-subtle)] bg-transparent text-[var(--text-muted)]/50 line-through",
                              )}
                            >
                              {OS_BADGE_LABELS[os]}
                            </span>
                          );
                        })}
                      </>
                    ) : (
                      <span className="border border-[var(--accent-ai)]/35 bg-[var(--accent-ai)]/10 px-1.5 py-0.5 text-[var(--accent-ai)]">
                        ALL OS · REMOTE ADAPTER
                      </span>
                    )}
                  </div>
                  {engine.highlight && (
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      {engine.highlight}
                    </span>
                  )}
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--border-subtle)] pt-3">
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
        )}

        {/* Interactive Engine Picker & Embedding Dimension Cheat Sheet */}
        <BlueprintFrame
          label="TOOL // ENGINE PICKER & EMBEDDING CHEAT SHEET"
          rightLabel="FROM EMVECT V0.2 COLLECTION WIZARD"
          accentCorners
          className="mt-10 overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-4 py-2.5">
            <div
              role="tablist"
              aria-label="Vector database planning guides"
              className="flex flex-wrap gap-1.5 font-mono text-[11px]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={helperTab === "picker"}
                onClick={() => setHelperTab("picker")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 transition-colors",
                  helperTab === "picker"
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/14 font-semibold text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                )}
              >
                <Compass className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                Which Engine Should I Pick?
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={helperTab === "dimensions"}
                onClick={() => setHelperTab("dimensions")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 transition-colors",
                  helperTab === "dimensions"
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/14 font-semibold text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                )}
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                Embedding Dimensions &amp; Metrics
              </button>
            </div>
            <span className="hidden font-mono text-[10px] text-[var(--text-muted)] sm:inline">
              INTERACTIVE REFERENCE
            </span>
          </div>

          <div className="blueprint-inset-grid p-4 sm:p-6">
            {helperTab === "picker" ? (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {ENGINE_WORKLOAD_PICKS.map((w) => {
                    const active = w.id === selectedWorkloadId;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setSelectedWorkloadId(w.id)}
                        className={cn(
                          "cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors",
                          active
                            ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] font-semibold text-[var(--accent-contrast)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-blueprint)] hover:text-[var(--text-primary)]",
                        )}
                      >
                        {w.label}
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {activeWorkload.summary}
                </p>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {recommendedEngines.map((eng) => (
                    <div
                      key={eng.key}
                      className="flex items-center gap-3 border border-[var(--border-blueprint)] bg-[var(--bg-surface)] p-3"
                    >
                      <EngineIcon engineKey={eng.key} size="sm" />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[var(--text-primary)]">
                          {eng.name}
                        </div>
                        <div className="truncate font-mono text-[10px] text-[var(--accent-secondary)]">
                          {eng.highlight ?? eng.runtime}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-7">
                  <div className="font-mono text-[10px] tracking-wider uppercase text-[var(--text-muted)]">
                    SELECT DIMENSION PRESET
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {EMBEDDING_DIMENSIONS.map((d) => {
                      const active = d.dim === selectedDim;
                      return (
                        <button
                          key={d.dim}
                          type="button"
                          onClick={() => setSelectedDim(d.dim)}
                          className={cn(
                            "cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors",
                            active
                              ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] font-bold text-[var(--accent-contrast)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-blueprint)] hover:text-[var(--text-primary)]",
                          )}
                        >
                          {d.dim}d
                        </button>
                      );
                    })}
                  </div>

                  <div className="border border-[var(--border-blueprint)] bg-[var(--bg-surface)] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-lg font-bold text-[var(--accent-primary)]">
                        {activeDimPreset.dim} dimensions
                      </span>
                      <span className="border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent-secondary)]">
                        {activeDimPreset.tier}
                      </span>
                    </div>
                    <div className="mt-2 font-mono text-xs text-[var(--text-primary)]">
                      {activeDimPreset.models}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {activeDimPreset.useCase}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 lg:col-span-5">
                  <div className="font-mono text-[10px] tracking-wider uppercase text-[var(--text-muted)]">
                    DISTANCE METRICS
                  </div>
                  {DISTANCE_METRICS.map((m) => (
                    <div
                      key={m.id}
                      className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[var(--text-primary)]">
                          {m.name}
                        </span>
                        <span className="font-mono text-[9.5px] text-[var(--accent-primary)]">
                          {m.badge}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                        {m.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </BlueprintFrame>
      </div>
    </section>
  );
}
