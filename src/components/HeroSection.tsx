import { useState } from "react";
import {
  Activity,
  ArrowDown,
  Check,
  Code2,
  Copy,
  Download,
  Github,
  Lock,
  Play,
  Search,
  Sparkles,
  Terminal,
} from "lucide-react";
import { BlueprintFrame } from "@/components/BlueprintPrimitives";
import { EngineIcon } from "@/components/EngineIcon";
import { SNIPPET_TABS } from "@/data/features";
import {
  getPrimaryDownloadForOS,
  REPO_URL,
  type ParsedRelease,
  type VisitorOS,
} from "@/lib/releases";
import { cn } from "@/lib/utils";

type PreviewTab = "supervisor" | "search" | "visualizer" | "snippets";

const PREVIEW_TABS: { id: PreviewTab; code: string; label: string; icon: typeof Activity }[] = [
  { id: "supervisor", code: "01", label: "Runtime Supervisor", icon: Activity },
  { id: "search", code: "02", label: "Search & A/B", icon: Search },
  { id: "visualizer", code: "03", label: "2D/3D Visualizer", icon: Sparkles },
  { id: "snippets", code: "04", label: "Code Snippets", icon: Code2 },
];

const MOCK_INSTANCES = [
  {
    key: "qdrant",
    name: "qdrant-docs-prod",
    port: ":6333",
    status: "RUNNING",
    ram: "64 MB",
    cpu: "0.4%",
    uptime: "4h 18m",
  },
  {
    key: "pgvector",
    name: "pg17-rag-local",
    port: ":5432",
    status: "RUNNING",
    ram: "92 MB",
    cpu: "0.7%",
    uptime: "2h 05m",
  },
  {
    key: "lancedb",
    name: "lancedb-embeddings",
    port: "embedded",
    status: "0 MB IDLE",
    ram: "0 MB",
    cpu: "0.0%",
    uptime: "on-demand",
  },
  {
    key: "chroma",
    name: "chroma-eval-set",
    port: ":8000",
    status: "STOPPED",
    ram: "0 MB",
    cpu: "0.0%",
    uptime: "auto-stopped",
  },
];

const CLUSTER_POINTS = [
  { id: "doc_014", x: 74, y: 58, cluster: "Rust Supervisor", color: "#14B8A6", score: "0.942" },
  { id: "doc_019", x: 96, y: 74, cluster: "Rust Supervisor", color: "#14B8A6", score: "0.918" },
  { id: "doc_022", x: 64, y: 84, cluster: "Rust Supervisor", color: "#14B8A6", score: "0.905" },
  { id: "doc_031", x: 112, y: 52, cluster: "Rust Supervisor", color: "#14B8A6", score: "0.891" },
  { id: "doc_048", x: 224, y: 66, cluster: "HNSW Indexes", color: "#38BDF8", score: "0.874" },
  { id: "doc_052", x: 248, y: 52, cluster: "HNSW Indexes", color: "#38BDF8", score: "0.861" },
  { id: "doc_059", x: 266, y: 84, cluster: "HNSW Indexes", color: "#38BDF8", score: "0.849" },
  { id: "doc_063", x: 214, y: 92, cluster: "HNSW Indexes", color: "#38BDF8", score: "0.838" },
  { id: "doc_081", x: 162, y: 146, cluster: "Embedding APIs", color: "#818CF8", score: "0.812" },
  { id: "doc_088", x: 192, y: 158, cluster: "Embedding APIs", color: "#818CF8", score: "0.799" },
  { id: "doc_094", x: 142, y: 164, cluster: "Embedding APIs", color: "#818CF8", score: "0.785" },
  { id: "doc_099", x: 178, y: 132, cluster: "Embedding APIs", color: "#818CF8", score: "0.773" },
];

export function HeroSection({
  release,
  visitorOS,
}: {
  release: ParsedRelease;
  visitorOS: VisitorOS;
}) {
  const [activeTab, setActiveTab] = useState<PreviewTab>("supervisor");
  const [activeSnippet, setActiveSnippet] = useState<(typeof SNIPPET_TABS)[number]["id"]>("python");
  const [hoveredPoint, setHoveredPoint] = useState(CLUSTER_POINTS[0]);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const primary = getPrimaryDownloadForOS(release, visitorOS);
  const currentSnippet =
    SNIPPET_TABS.find((t) => t.id === activeSnippet) ?? SNIPPET_TABS[0];

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(currentSnippet.code);
      setCopiedSnippet(true);
      window.setTimeout(() => setCopiedSnippet(false), 1600);
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <section id="top" className="relative pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Coordinate header bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--border-subtle)] pb-3 font-mono text-[11px] tracking-widest uppercase text-[var(--text-muted)]">
          <span className="flex items-center gap-2">
            <span className="relative inline-block h-2 w-2 rounded-full bg-[var(--status-running)] text-[var(--status-running)] pulse-dot" />
            SHEET 00 // ZERO-DOCKER NATIVE VECTOR DB MANAGER
          </span>
          <span className="hidden sm:inline">
            TAURI V2 · RUST · REACT 19 · MIT OPEN SOURCE
          </span>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Copy + OS-Aware Download CTA */}
          <div className="lg:col-span-5">
            <div className="mb-5 inline-flex items-center gap-2 border border-[var(--border-blueprint)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] tracking-wider uppercase text-[var(--accent-secondary)]">
              <span>REV {release.tag}</span>
              <span className="text-[var(--border-strong)]">|</span>
              <span className="text-[var(--accent-primary)]">NO DOCKER REQUIRED</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              Native Vector Databases.{" "}
              <span className="bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-primary-hover)] to-[var(--accent-secondary)] bg-clip-text text-transparent">
                Engineered Without Docker.
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
              Install, supervise, query, migrate, and visualize 15 local and remote vector
              databases from one lightweight Rust + Tauri v2 desktop studio. Local-first,
              zero telemetry, with API secrets locked strictly in your OS Keyring.
            </p>

            {/* Primary OS-Aware Download CTA */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={primary.url}
                className="group inline-flex items-center justify-center gap-3 bg-[var(--accent-primary)] px-5 py-3.5 text-sm font-semibold text-[var(--accent-contrast)] shadow-[0_0_28px_-8px_rgba(20,184,166,0.65)] transition-all hover:bg-[var(--accent-primary-hover)]"
              >
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                <span className="text-left leading-tight">
                  <span className="block">{primary.label}</span>
                  <span className="block font-mono text-[10px] font-medium opacity-80">
                    {primary.sublabel}
                    {primary.size ? ` · ${primary.size}` : ""}
                  </span>
                </span>
              </a>

              <a
                href="#download"
                className="inline-flex items-center justify-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)]"
              >
                <ArrowDown className="h-3.5 w-3.5" />
                All Platforms
              </a>
            </div>

            {/* Trust / Spec Metadata Line */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                OS Keyring Secrets
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                Zero Telemetry
              </span>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] underline decoration-dashed underline-offset-4 hover:text-[var(--accent-primary)]"
              >
                <Github className="h-3.5 w-3.5" />
                MIT Open Source
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Blueprint Schematic of Emvect Desktop UI */}
          <div className="lg:col-span-7">
            <BlueprintFrame
              label="FIG 01 // INTERACTIVE DESKTOP SCHEMATIC"
              rightLabel="EMVECT STUDIO · LIVE SPEC"
              accentCorners
              className="overflow-hidden shadow-2xl"
            >
              {/* Tab Strip */}
              <div
                role="tablist"
                aria-label="Emvect workspace preview modes"
                className="grid grid-cols-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 sm:grid-cols-4"
              >
                {PREVIEW_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        "flex cursor-pointer items-center justify-center gap-1.5 border-b-2 px-3 py-2.5 font-mono text-[11px] transition-colors",
                        active
                          ? "border-[var(--accent-primary)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                          : "border-transparent text-[var(--text-muted)] hover:bg-[var(--bg-surface)]/50 hover:text-[var(--text-secondary)]",
                      )}
                    >
                      <Icon className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Schematic Viewport */}
              <div className="blueprint-inset-grid min-h-[340px] p-4 sm:p-5">
                {activeTab === "supervisor" && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border border-dashed border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 px-3 py-2 font-mono text-[11px]">
                      <span className="text-[var(--text-secondary)]">
                        SUPERVISOR //{" "}
                        <span className="text-[var(--status-running)]">2 ACTIVE DAEMONS</span> · 1
                        EMBEDDED
                      </span>
                      <span className="text-[var(--accent-secondary)]">
                        CREATE_NO_WINDOW · TRAY READY
                      </span>
                    </div>

                    <div className="divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95">
                      {MOCK_INSTANCES.map((inst) => (
                        <div
                          key={inst.name}
                          className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5"
                        >
                          <div className="flex items-center gap-3">
                            <EngineIcon engineKey={inst.key} size="sm" />
                            <div>
                              <div className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                                {inst.name}
                              </div>
                              <div className="font-mono text-[10px] text-[var(--text-muted)]">
                                127.0.0.1 {inst.port} · {inst.uptime}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 font-mono text-[11px]">
                            <span className="hidden text-[var(--text-secondary)] sm:inline">
                              RAM {inst.ram}
                            </span>
                            <span className="hidden text-[var(--text-muted)] md:inline">
                              CPU {inst.cpu}
                            </span>
                            <span
                              className={cn(
                                "border px-2 py-0.5 text-[10px] font-medium",
                                inst.status === "RUNNING" &&
                                  "border-[var(--status-running)]/40 bg-[var(--status-running)]/12 text-[var(--status-running)]",
                                inst.status === "0 MB IDLE" &&
                                  "border-[var(--accent-secondary)]/40 bg-[var(--accent-secondary)]/12 text-[var(--accent-secondary)]",
                                inst.status === "STOPPED" &&
                                  "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-muted)]",
                              )}
                            >
                              {inst.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
                      <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 p-2.5">
                        <div className="text-[var(--text-muted)]">TOTAL RAM</div>
                        <div className="mt-0.5 text-sm font-bold text-[var(--accent-primary)]">
                          156 MB
                        </div>
                      </div>
                      <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 p-2.5">
                        <div className="text-[var(--text-muted)]">DOCKER OVERHEAD</div>
                        <div className="mt-0.5 text-sm font-bold text-[var(--status-running)]">
                          0 MB
                        </div>
                      </div>
                      <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 p-2.5">
                        <div className="text-[var(--text-muted)]">AUTO-STOP IDLE</div>
                        <div className="mt-0.5 text-sm font-bold text-[var(--accent-secondary)]">
                          15 MIN
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "search" && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 border border-[var(--border-blueprint)] bg-[var(--bg-canvas)]/90 px-3 py-2 font-mono text-xs">
                      <span className="truncate text-[var(--text-primary)]">
                        <span className="text-[var(--accent-primary)]">&gt;</span> &quot;graceful
                        windows child process shutdown&quot;
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 bg-[var(--accent-primary)]/15 px-2 py-0.5 text-[10px] text-[var(--accent-primary-hover)]">
                        <Play className="h-2.5 w-2.5" /> A/B COMPARE
                      </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                        <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
                          <span className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                            <EngineIcon engineKey="qdrant" size="sm" /> Qdrant HNSW
                          </span>
                          <span className="text-[var(--status-running)]">4.2 ms</span>
                        </div>
                        <div className="space-y-1.5 font-mono text-[11px]">
                          {[
                            { id: "win_ctrl_break.rs", score: 0.942, w: "94%" },
                            { id: "process_manager.rs", score: 0.891, w: "89%" },
                            { id: "backup_snapshot.rs", score: 0.814, w: "81%" },
                          ].map((r) => (
                            <div key={r.id}>
                              <div className="flex justify-between text-[10px]">
                                <span className="text-[var(--text-secondary)]">{r.id}</span>
                                <span className="text-[var(--accent-primary)]">{r.score}</span>
                              </div>
                              <div className="mt-0.5 h-1.5 w-full bg-[var(--bg-elevated)]">
                                <div
                                  className="h-full bg-[var(--accent-primary)]"
                                  style={{ width: r.w }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                        <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
                          <span className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                            <EngineIcon engineKey="pgvector" size="sm" /> pgvector HNSW
                          </span>
                          <span className="text-[var(--accent-secondary)]">9.6 ms</span>
                        </div>
                        <div className="space-y-1.5 font-mono text-[11px]">
                          {[
                            { id: "win_ctrl_break.rs", score: 0.938, w: "93%" },
                            { id: "process_manager.rs", score: 0.884, w: "88%" },
                            { id: "tray_lifecycle.rs", score: 0.802, w: "80%" },
                          ].map((r) => (
                            <div key={r.id}>
                              <div className="flex justify-between text-[10px]">
                                <span className="text-[var(--text-secondary)]">{r.id}</span>
                                <span className="text-[var(--accent-secondary)]">{r.score}</span>
                              </div>
                              <div className="mt-0.5 h-1.5 w-full bg-[var(--bg-elevated)]">
                                <div
                                  className="h-full bg-[var(--accent-secondary)]"
                                  style={{ width: r.w }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border border-dashed border-[var(--border-subtle)] px-3 py-2 font-mono text-[10px] text-[var(--text-muted)]">
                      <span>EMBEDDER: OLLAMA · NOMIC-EMBED-TEXT (768D)</span>
                      <span>METRIC: COSINE · OVERLAP: 67%</span>
                    </div>
                  </div>
                )}

                {activeTab === "visualizer" && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[var(--text-muted)]">
                      <span>PROJECTION: RUST-NATIVE UMAP (2D / 3D WEBGL)</span>
                      <span className="text-[var(--accent-primary)]">
                        HOVER NODE TO INSPECT
                      </span>
                    </div>

                    <div className="relative border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 p-2">
                      <svg
                        viewBox="0 0 340 195"
                        className="h-48 w-full"
                        role="img"
                        aria-label="Interactive vector cluster scatter plot preview"
                      >
                        {/* Blueprint axes */}
                        <line
                          x1="28"
                          y1="175"
                          x2="320"
                          y2="175"
                          stroke="var(--border-strong)"
                          strokeDasharray="3 3"
                        />
                        <line
                          x1="28"
                          y1="18"
                          x2="28"
                          y2="175"
                          stroke="var(--border-strong)"
                          strokeDasharray="3 3"
                        />
                        {/* Cluster hulls */}
                        <ellipse
                          cx="86"
                          cy="68"
                          rx="42"
                          ry="30"
                          fill="#14B8A6"
                          fillOpacity="0.08"
                          stroke="#14B8A6"
                          strokeOpacity="0.45"
                          strokeDasharray="4 3"
                        />
                        <ellipse
                          cx="238"
                          cy="72"
                          rx="46"
                          ry="32"
                          fill="#38BDF8"
                          fillOpacity="0.08"
                          stroke="#38BDF8"
                          strokeOpacity="0.45"
                          strokeDasharray="4 3"
                        />
                        <ellipse
                          cx="168"
                          cy="149"
                          rx="42"
                          ry="22"
                          fill="#818CF8"
                          fillOpacity="0.09"
                          stroke="#818CF8"
                          strokeOpacity="0.45"
                          strokeDasharray="4 3"
                        />

                        {/* Crosshair on selected point */}
                        <line
                          x1={hoveredPoint.x}
                          y1="18"
                          x2={hoveredPoint.x}
                          y2="175"
                          stroke={hoveredPoint.color}
                          strokeOpacity="0.3"
                          strokeDasharray="2 3"
                        />
                        <line
                          x1="28"
                          y1={hoveredPoint.y}
                          x2="320"
                          y2={hoveredPoint.y}
                          stroke={hoveredPoint.color}
                          strokeOpacity="0.3"
                          strokeDasharray="2 3"
                        />

                        {CLUSTER_POINTS.map((pt) => {
                          const isSelected = pt.id === hoveredPoint.id;
                          return (
                            <g
                              key={pt.id}
                              onMouseEnter={() => setHoveredPoint(pt)}
                              onClick={() => setHoveredPoint(pt)}
                              className="cursor-pointer"
                            >
                              {isSelected && (
                                <circle
                                  cx={pt.x}
                                  cy={pt.y}
                                  r="10"
                                  fill="none"
                                  stroke={pt.color}
                                  strokeWidth="1.2"
                                />
                              )}
                              <circle
                                cx={pt.x}
                                cy={pt.y}
                                r={isSelected ? 5.5 : 4}
                                fill={pt.color}
                              />
                            </g>
                          );
                        })}

                        <text
                          x="36"
                          y="16"
                          fill="var(--text-muted)"
                          fontSize="8"
                          fontFamily="var(--font-mono)"
                        >
                          UMAP-Y
                        </text>
                        <text
                          x="284"
                          y="188"
                          fill="var(--text-muted)"
                          fontSize="8"
                          fontFamily="var(--font-mono)"
                        >
                          UMAP-X
                        </text>
                      </svg>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-[11px]">
                      <span className="text-[var(--text-primary)]">
                        ID: <strong style={{ color: hoveredPoint.color }}>{hoveredPoint.id}</strong>{" "}
                        · {hoveredPoint.cluster}
                      </span>
                      <span className="text-[var(--text-secondary)]">
                        COSINE {hoveredPoint.score} · ({hoveredPoint.x}, {hoveredPoint.y})
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === "snippets" && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1">
                        {SNIPPET_TABS.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setActiveSnippet(s.id)}
                            className={cn(
                              "cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors",
                              activeSnippet === s.id
                                ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/15 text-[var(--accent-primary-hover)]"
                                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                            )}
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={copySnippet}
                        className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                      >
                        {copiedSnippet ? (
                          <>
                            <Check className="h-3 w-3 text-[var(--status-running)]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>

                    <pre className="overflow-x-auto border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 p-3.5 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                      <code>{currentSnippet.code}</code>
                    </pre>

                    <div className="font-mono text-[10px] text-[var(--text-muted)]">
                      AUTO-GENERATED WITH PLACEHOLDER ENV VARS · ZERO PLAINTEXT SECRETS
                    </div>
                  </div>
                )}
              </div>
            </BlueprintFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
