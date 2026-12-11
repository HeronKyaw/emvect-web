import { ArrowRight, CheckCircle2, Cpu, HardDrive, KeyRound } from "lucide-react";
import { BlueprintFrame, SectionHeader } from "@/components/BlueprintPrimitives";
import { REPO_URL } from "@/lib/releases";

const ARCHITECTURE_PILLARS = [
  {
    icon: Cpu,
    code: "LAYER-01",
    title: "Native Process Isolation",
    body: "Windows child processes spawn with CREATE_NO_WINDOW | CREATE_NEW_PROCESS_GROUP and stop cleanly via CTRL_BREAK_EVENT; macOS & Linux use POSIX process groups.",
  },
  {
    icon: KeyRound,
    code: "LAYER-02",
    title: "OS Keyring Credential Vault",
    body: "API tokens and database passwords live exclusively in Windows Credential Manager, macOS Keychain, or Linux Secret Service—never plaintext in SQLite.",
  },
  {
    icon: HardDrive,
    code: "LAYER-03",
    title: "Consistent Stop-Before-Zip Backups",
    body: "Snapshots gracefully stop running local engines before archiving data directories so SQLite, Chroma, and PostgreSQL WAL files stay 100% consistent.",
  },
];

export function ArchitectureSection() {
  return (
    <section id="architecture" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sheet="SHEET 03"
          code="SYSTEM ARCHITECTURE"
          title="Engineered native from the OS layer up."
          description="No container VMs, no 4 GB memory ballooning, and no bundled browser engine overhead. Emvect pairs a thin React 19 UI with a Rust Tauri v2 core that supervises native engine binaries directly."
        />

        {/* Custom Blueprint SVG Schematic */}
        <BlueprintFrame
          label="FIG 02 // EMVECT RUNTIME TOPOLOGY"
          rightLabel="TAURI V2 · RUST CORE · ZERO CONTAINERS"
          accentCorners
          className="overflow-hidden"
        >
          <div className="blueprint-inset-grid overflow-x-auto p-4 sm:p-8">
            <svg
              viewBox="0 0 1060 360"
              className="mx-auto min-w-[740px] w-full max-w-[1020px]"
              role="img"
              aria-label="Emvect System Architecture Blueprint Diagram"
            >
              <defs>
                <marker
                  id="arrowTeal"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-primary)" />
                </marker>
                <marker
                  id="arrowCyan"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-secondary)" />
                </marker>
              </defs>

              {/* Column 1: Frontend UI */}
              <g>
                <rect
                  x="20"
                  y="32"
                  width="210"
                  height="296"
                  fill="var(--bg-surface)"
                  stroke="var(--border-blueprint)"
                  strokeWidth="1.5"
                />
                <text
                  x="36"
                  y="56"
                  fill="var(--accent-secondary)"
                  fontFamily="var(--font-mono)"
                  fontSize="10"
                  letterSpacing="1.2"
                >
                  01 // DESKTOP UI
                </text>
                <text
                  x="36"
                  y="80"
                  fill="var(--text-primary)"
                  fontFamily="var(--font-sans)"
                  fontSize="15"
                  fontWeight="700"
                >
                  React 19 + WebView
                </text>
                <text
                  x="36"
                  y="98"
                  fill="var(--text-muted)"
                  fontFamily="var(--font-mono)"
                  fontSize="10"
                >
                  Destroy-on-Close Tray Mode
                </text>

                {[
                  { y: 122, t: "Multi-Tab Explorer" },
                  { y: 162, t: "Search & A/B Compare" },
                  { y: 202, t: "2D/3D WebGL Plot" },
                  { y: 242, t: "Engine Store & Logs" },
                  { y: 282, t: "Migrations Wizard" },
                ].map((box) => (
                  <g key={box.t}>
                    <rect
                      x="36"
                      y={box.y}
                      width="178"
                      height="30"
                      fill="var(--bg-elevated)"
                      stroke="var(--border-subtle)"
                    />
                    <text
                      x="48"
                      y={box.y + 19}
                      fill="var(--text-secondary)"
                      fontFamily="var(--font-mono)"
                      fontSize="11"
                    >
                      {box.t}
                    </text>
                  </g>
                ))}
              </g>

              {/* Connector 1 -> 2: Tauri IPC */}
              <line
                x1="230"
                y1="180"
                x2="314"
                y2="180"
                stroke="var(--accent-primary)"
                strokeWidth="1.8"
                strokeDasharray="6 4"
                className="schematic-flow"
                markerEnd="url(#arrowTeal)"
                markerStart="url(#arrowTeal)"
              />
              <rect
                x="240"
                y="144"
                width="68"
                height="22"
                fill="var(--bg-canvas)"
                stroke="var(--border-subtle)"
              />
              <text
                x="274"
                y="159"
                textAnchor="middle"
                fill="var(--accent-primary)"
                fontFamily="var(--font-mono)"
                fontSize="9.5"
              >
                TAURI IPC
              </text>

              {/* Column 2: Rust Backend Core */}
              <g>
                <rect
                  x="320"
                  y="20"
                  width="326"
                  height="320"
                  fill="var(--bg-surface)"
                  stroke="var(--accent-primary)"
                  strokeWidth="1.6"
                />
                <text
                  x="338"
                  y="44"
                  fill="var(--accent-primary)"
                  fontFamily="var(--font-mono)"
                  fontSize="10"
                  letterSpacing="1.2"
                >
                  02 // RUST BACKEND CORE
                </text>
                <text
                  x="338"
                  y="68"
                  fill="var(--text-primary)"
                  fontFamily="var(--font-sans)"
                  fontSize="15"
                  fontWeight="700"
                >
                  Tauri v2 Native Supervisor
                </text>

                {[
                  {
                    y: 88,
                    title: "ProcessManager & Metrics",
                    sub: "Health poll · Crash backoff · Idle stop",
                  },
                  {
                    y: 146,
                    title: "Unified VectorDbAdapter",
                    sub: "Async trait for all 15 local & cloud DBs",
                  },
                  {
                    y: 204,
                    title: "Rust PCA / UMAP Engine",
                    sub: "Native projection + 6 Embedding APIs",
                  },
                  {
                    y: 262,
                    title: "SQLite Registry + OS Keyring",
                    sub: "app.db metadata · OS Credential Vault",
                  },
                ].map((mod) => (
                  <g key={mod.title}>
                    <rect
                      x="338"
                      y={mod.y}
                      width="290"
                      height="46"
                      fill="var(--bg-elevated)"
                      stroke="var(--border-subtle)"
                    />
                    <text
                      x="350"
                      y={mod.y + 19}
                      fill="var(--text-primary)"
                      fontFamily="var(--font-mono)"
                      fontSize="11"
                      fontWeight="600"
                    >
                      {mod.title}
                    </text>
                    <text
                      x="350"
                      y={mod.y + 35}
                      fill="var(--text-muted)"
                      fontFamily="var(--font-mono)"
                      fontSize="9.5"
                    >
                      {mod.sub}
                    </text>
                  </g>
                ))}
              </g>

              {/* Connectors 2 -> 3 */}
              <path
                d="M 646 110 L 722 82"
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth="1.6"
                strokeDasharray="5 4"
                className="schematic-flow"
                markerEnd="url(#arrowTeal)"
              />
              <path
                d="M 646 180 L 722 180"
                fill="none"
                stroke="var(--accent-secondary)"
                strokeWidth="1.6"
                strokeDasharray="5 4"
                className="schematic-flow"
                markerEnd="url(#arrowCyan)"
              />
              <path
                d="M 646 250 L 722 278"
                fill="none"
                stroke="var(--accent-ai)"
                strokeWidth="1.6"
                strokeDasharray="5 4"
                className="schematic-flow"
                markerEnd="url(#arrowCyan)"
              />

              {/* Column 3: Target Engines */}
              <g>
                {/* Local Daemons */}
                <rect
                  x="728"
                  y="32"
                  width="312"
                  height="88"
                  fill="var(--bg-surface)"
                  stroke="var(--border-blueprint)"
                />
                <text
                  x="744"
                  y="54"
                  fill="var(--accent-primary)"
                  fontFamily="var(--font-mono)"
                  fontSize="10"
                >
                  LOCAL NATIVE DAEMONS
                </text>
                <text
                  x="744"
                  y="75"
                  fill="var(--text-primary)"
                  fontFamily="var(--font-sans)"
                  fontSize="13"
                  fontWeight="700"
                >
                  Qdrant · Chroma · pgvector · +7
                </text>
                <text
                  x="744"
                  y="96"
                  fill="var(--text-muted)"
                  fontFamily="var(--font-mono)"
                  fontSize="9.5"
                >
                  SHA-256 binaries · Silent process spawn
                </text>

                {/* Embedded Zero-RAM */}
                <rect
                  x="728"
                  y="136"
                  width="312"
                  height="88"
                  fill="var(--bg-surface)"
                  stroke="var(--border-blueprint)"
                />
                <text
                  x="744"
                  y="158"
                  fill="var(--accent-secondary)"
                  fontFamily="var(--font-mono)"
                  fontSize="10"
                >
                  EMBEDDED (0 MB IDLE RAM)
                </text>
                <text
                  x="744"
                  y="179"
                  fill="var(--text-primary)"
                  fontFamily="var(--font-sans)"
                  fontSize="13"
                  fontWeight="700"
                >
                  LanceDB · sqlite-vec · DuckDB
                </text>
                <text
                  x="744"
                  y="200"
                  fill="var(--text-muted)"
                  fontFamily="var(--font-mono)"
                  fontSize="9.5"
                >
                  Direct disk I/O · Zero background daemon
                </text>

                {/* Remote Clusters */}
                <rect
                  x="728"
                  y="240"
                  width="312"
                  height="88"
                  fill="var(--bg-surface)"
                  stroke="var(--border-subtle)"
                />
                <text
                  x="744"
                  y="262"
                  fill="var(--accent-ai)"
                  fontFamily="var(--font-mono)"
                  fontSize="10"
                >
                  REMOTE &amp; CLOUD CLUSTERS
                </text>
                <text
                  x="744"
                  y="283"
                  fill="var(--text-primary)"
                  fontFamily="var(--font-sans)"
                  fontSize="13"
                  fontWeight="700"
                >
                  Pinecone · Milvus · Weaviate · Redis
                </text>
                <text
                  x="744"
                  y="304"
                  fill="var(--text-muted)"
                  fontFamily="var(--font-mono)"
                  fontSize="9.5"
                >
                  TLS + Read-Only prod lock · Keyring auth
                </text>
              </g>
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 px-5 py-3 font-mono text-[11px] text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--status-running)]" />
              Strictly isolated OS APIs under <code>backend/src/platform/</code>
            </span>
            <a
              href={`${REPO_URL}/blob/main/docs/architecture.md`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--accent-secondary)] hover:text-[var(--accent-primary-hover)]"
            >
              Read full architecture doc
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </BlueprintFrame>

        {/* 3 Engineering Pillars */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {ARCHITECTURE_PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <BlueprintFrame key={p.code} className="p-5">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-[var(--text-muted)]">
                  <span>{p.code}</span>
                  <Icon className="h-4 w-4 text-[var(--accent-secondary)]" />
                </div>
                <h3 className="mt-3 text-base font-bold text-[var(--text-primary)]">
                  {p.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {p.body}
                </p>
              </BlueprintFrame>
            );
          })}
        </div>
      </div>
    </section>
  );
}
