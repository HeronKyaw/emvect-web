export interface MetricItem {
  code: string;
  value: string;
  label: string;
  detail: string;
}

export interface FeatureModule {
  id: string;
  title: string;
  summary: string;
  specTag: string;
  bullets: string[];
  icon: "store" | "cpu" | "layers" | "search" | "scatter" | "shield";
}

export const METRICS: MetricItem[] = [
  {
    code: "ENG-COUNT",
    value: "15",
    label: "Vector Engines",
    detail: "Local daemons, 0 MB embedded & cloud clusters",
  },
  {
    code: "IDLE-MEM",
    value: "0 MB",
    label: "Embedded Idle RAM",
    detail: "LanceDB, sqlite-vec & DuckDB + tray reclaim",
  },
  {
    code: "TELEMETRY",
    value: "0",
    label: "Tracking Events",
    detail: "100% local-first · OS Keyring secret storage",
  },
  {
    code: "TARGETS",
    value: "3 OS",
    label: "Native Desktop",
    detail: "Windows x64 · macOS Silicon/Intel · Linux x64",
  },
];

export const FEATURE_MODULES: FeatureModule[] = [
  {
    id: "MOD-01",
    title: "One-Click Engine Store",
    summary:
      "Browse dedicated engine pages with version pickers, OS/arch compatibility badges, and persistent background downloads.",
    specTag: "SHA-256 VERIFIED",
    bullets: [
      "Pause, resume & stop downloads from top bar",
      "Automatic archive extraction & checksum validation",
      "Zero container VM or hypervisor memory tax",
    ],
    icon: "store",
  },
  {
    id: "MOD-02",
    title: "Silent Process Supervisor",
    summary:
      "Runs native database daemons invisibly with automatic port conflict suggestions, health polling, and crash recovery.",
    specTag: "CREATE_NO_WINDOW",
    bullets: [
      "Live CPU, RAM & disk telemetry + rotating logs",
      "System tray mode reclaims WebView RAM on close",
      "Stop-before-zip backups guarantee clean WAL snapshots",
    ],
    icon: "cpu",
  },
  {
    id: "MOD-03",
    title: "Multi-Tab Vector Explorer",
    summary:
      "Inspect schemas, virtualized vector tables, and JSON payloads side-by-side across local and remote collections.",
    specTag: "HNSW · IVFFLAT",
    bullets: [
      "Create/drop Qdrant payload & pgvector indexes",
      "Smart collection wizard with dimension & metric guide",
      "Groups, color tags & production Read-Only lock",
    ],
    icon: "layers",
  },
  {
    id: "MOD-04",
    title: "Search Playground & A/B Compare",
    summary:
      "Run vector or plain-text semantic queries with metadata filters, score histograms, and side-by-side latency diffs.",
    specTag: "6 EMBEDDING APIS",
    bullets: [
      "Ollama, OpenAI-compat, Gemini, Cohere, Voyage & TEI",
      "Reusable search presets & per-collection history",
      "Copy Python, TypeScript, C#, curl & SQL snippets",
    ],
    icon: "search",
  },
  {
    id: "MOD-05",
    title: "2D/3D WebGL Visualizer",
    summary:
      "Project high-dimensional embeddings into interactive 2D/3D cluster maps computed natively in Rust.",
    specTag: "RUST PCA + UMAP",
    bullets: [
      "Power-iteration PCA & UMAP dimensionality reduction",
      "Inspect cluster neighborhoods & payload attributes",
      "Zero external Python notebook setup required",
    ],
    icon: "scatter",
  },
  {
    id: "MOD-06",
    title: "Migrations, Ingestion & Security",
    summary:
      "Migrate or re-embed collections across any two engines, preview .md/.txt chunking, and keep credentials locked in your OS.",
    specTag: "OS KEYRING · ED25519",
    bullets: [
      "Cross-engine migration wizard + JSONL/CSV transfer",
      "Secrets stored strictly in OS Keyring (never SQLite)",
      "Ed25519-verified in-app updates (Stable & Beta)",
    ],
    icon: "shield",
  },
];

export const SNIPPET_TABS = [
  {
    id: "python",
    label: "Python",
    code: `from qdrant_client import QdrantClient

client = QdrantClient(url="http://127.0.0.1:6333")
hits = client.query_points(
    collection_name="docs_v2",
    query=embed("native rust vector supervisor"),
    limit=8,
    with_payload=True,
)`,
  },
  {
    id: "ts",
    label: "TypeScript",
    code: `import { QdrantClient } from "@qdrant/js-client-rest";

const client = new QdrantClient({ url: "http://127.0.0.1:6333" });
const hits = await client.query("docs_v2", {
  query: await embed("native rust vector supervisor"),
  limit: 8,
  with_payload: true,
});`,
  },
  {
    id: "sql",
    label: "pgvector SQL",
    code: `SELECT id, title, 1 - (embedding <=> $1::vector) AS cosine_score
FROM docs_v2
WHERE metadata->>'env' = 'production'
ORDER BY embedding <=> $1::vector
LIMIT 8;`,
  },
  {
    id: "curl",
    label: "curl",
    code: `curl -X POST http://127.0.0.1:6333/collections/docs_v2/points/query \\
  -H "Content-Type: application/json" \\
  -d '{"query":[0.012,-0.044,0.089],"limit":8,"with_payload":true}'`,
  },
] as const;
