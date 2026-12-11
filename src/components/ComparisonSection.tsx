import { Check, Minus, X } from "lucide-react";
import { BlueprintFrame, SectionHeader } from "@/components/BlueprintPrimitives";

interface ComparisonRow {
  criterion: string;
  container: {
    label: string;
    detail: string;
    tone: "bad" | "warn";
  };
  emvect: {
    label: string;
    detail: string;
  };
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: "Idle Memory Footprint",
    container: {
      label: "2.0 – 4.5 GB RAM",
      detail: "Container VM + virtualized Linux kernel always resident",
      tone: "bad",
    },
    emvect: {
      label: "0 MB Embedded · ~60 MB Native",
      detail: "Zero-daemon embedded stores + tray mode reclaims WebView RAM",
    },
  },
  {
    criterion: "Local Engine Setup",
    container: {
      label: "YAML + Image Pulls",
      detail: "Maintain compose YAML files, volume mounts & port mappings",
      tone: "warn",
    },
    emvect: {
      label: "One-Click Engine Store",
      detail: "SHA-256 verified native binaries with auto port-conflict detection",
    },
  },
  {
    criterion: "Data Exploration & Querying",
    container: {
      label: "Fragmented Web UIs",
      detail: "Separate dashboards, curl scripts, or custom Python notebooks",
      tone: "warn",
    },
    emvect: {
      label: "Unified Multi-Tab Explorer",
      detail: "Same table, payload editor, HNSW index UI & A/B search across 15 DBs",
    },
  },
  {
    criterion: "2D / 3D Embedding Visualization",
    container: {
      label: "Manual Python Stack",
      detail: "Install Jupyter, scikit-learn, umap-learn & Plotly per project",
      tone: "bad",
    },
    emvect: {
      label: "Built-In Rust PCA + UMAP",
      detail: "Interactive 2D/3D WebGL cluster plots with zero Python dependencies",
    },
  },
  {
    criterion: "API Keys & Credentials",
    container: {
      label: "Plaintext .env Files",
      detail: "Tokens scattered across compose files and shell history",
      tone: "bad",
    },
    emvect: {
      label: "OS Native Keyring",
      detail: "Locked in Windows Credential Manager, macOS Keychain, or libsecret",
    },
  },
  {
    criterion: "Consistent Backups",
    container: {
      label: "Manual Volume Dumps",
      detail: "Risk of corrupted WAL files when copying live container volumes",
      tone: "warn",
    },
    emvect: {
      label: "Stop-Before-Zip Snapshots",
      detail: "Gracefully stops daemon before archiving for 100% clean WAL state",
    },
  },
];

export function ComparisonSection() {
  return (
    <section id="compare" aria-labelledby="compare-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sheet="SHEET 03B"
          code="CONTAINER VS. NATIVE BENCHMARK"
          headingId="compare-heading"
          title="Why developers go native for local vector work."
          description="Keep containers for production microservices. For local RAG iteration, embedding evaluation, and multi-engine inspection, native execution eliminates gigabytes of idle VM overhead."
        />

        <BlueprintFrame
          label="SPEC // RUNTIME COMPARISON MATRIX"
          rightLabel="CONTAINER WORKFLOW VS. EMVECT"
          accentCorners
          className="overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border-strong)] bg-[var(--bg-elevated)]/85 font-mono text-[11px] tracking-wider uppercase">
                  <th
                    scope="col"
                    className="w-[24%] px-5 py-3.5 text-[var(--text-muted)]"
                  >
                    Dimension
                  </th>
                  <th
                    scope="col"
                    className="w-[38%] border-l border-[var(--border-subtle)] px-5 py-3.5 text-[var(--text-secondary)]"
                  >
                    Container VMs + Compose + Web UIs
                  </th>
                  <th
                    scope="col"
                    className="w-[38%] border-l border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/8 px-5 py-3.5 text-[var(--accent-primary)]"
                  >
                    Emvect Native Desktop Studio
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] text-xs">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.criterion}
                    className="transition-colors hover:bg-[var(--bg-elevated)]/35"
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 align-top font-semibold text-[var(--text-primary)]"
                    >
                      {row.criterion}
                    </th>
                    <td className="border-l border-[var(--border-subtle)] px-5 py-4 align-top">
                      <div className="flex items-start gap-2.5">
                        {row.container.tone === "bad" ? (
                          <X
                            aria-hidden="true"
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--status-error)]"
                          />
                        ) : (
                          <Minus
                            aria-hidden="true"
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--status-starting)]"
                          />
                        )}
                        <div>
                          <div className="font-mono text-xs font-semibold text-[var(--text-secondary)]">
                            {row.container.label}
                          </div>
                          <div className="mt-0.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
                            {row.container.detail}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="border-l border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/[0.04] px-5 py-4 align-top">
                      <div className="flex items-start gap-2.5">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--status-running)]"
                        />
                        <div>
                          <div className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                            {row.emvect.label}
                          </div>
                          <div className="mt-0.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                            {row.emvect.detail}
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </BlueprintFrame>
      </div>
    </section>
  );
}
