export type EngineCategory = "local" | "embedded" | "remote";
export type OsPlatform = "win" | "mac" | "linux";

export interface EngineSpec {
  key: string;
  name: string;
  runtime: string;
  port: string;
  protocol: string;
  categories: EngineCategory[];
  /** Operating systems where local/embedded runtime is natively supported. Remote works on all OSes. */
  localOS: OsPlatform[];
  highlight?: string;
}

export const ENGINES: EngineSpec[] = [
  {
    key: "qdrant",
    name: "Qdrant",
    runtime: "Native daemon + Payload Index UI",
    port: "6333 / 6334",
    protocol: "HTTP · gRPC",
    categories: ["local", "remote"],
    localOS: ["win", "mac", "linux"],
    highlight: "HNSW + Payload Indexes",
  },
  {
    key: "chroma",
    name: "Chroma",
    runtime: "Native CLI daemon",
    port: "8000",
    protocol: "HTTP / HTTPS",
    categories: ["local", "remote"],
    localOS: ["win", "mac", "linux"],
    highlight: "Dynamic dimensions",
  },
  {
    key: "pgvector",
    name: "PostgreSQL + pgvector",
    runtime: "Portable postgres + vector ext",
    port: "5432",
    protocol: "postgresql:// + TLS",
    categories: ["local", "remote"],
    localOS: ["win", "mac", "linux"],
    highlight: "HNSW & IVFFlat Controls",
  },
  {
    key: "lancedb",
    name: "LanceDB",
    runtime: "Embedded local directory",
    port: "0 MB Idle",
    protocol: "Direct Disk",
    categories: ["embedded"],
    localOS: ["win", "mac", "linux"],
    highlight: "Zero-daemon footprint",
  },
  {
    key: "sqlite_vec",
    name: "SQLite + sqlite-vec",
    runtime: "Embedded vec0 virtual table",
    port: "0 MB Idle",
    protocol: "In-Process SQLite",
    categories: ["embedded"],
    localOS: ["win", "mac", "linux"],
    highlight: "Single-file vector store",
  },
  {
    key: "duckdb",
    name: "DuckDB + vss",
    runtime: "On-demand embedded CLI",
    port: "0 MB Idle",
    protocol: "Direct Disk",
    categories: ["embedded"],
    localOS: ["win", "mac", "linux"],
    highlight: "Analytical vector SQL",
  },
  {
    key: "meilisearch",
    name: "Meilisearch",
    runtime: "Native Rust daemon",
    port: "7700",
    protocol: "HTTP / HTTPS",
    categories: ["local", "remote"],
    localOS: ["win", "mac", "linux"],
    highlight: "Hybrid full-text + vector",
  },
  {
    key: "surrealdb",
    name: "SurrealDB",
    runtime: "Native daemon + SurrealKV",
    port: "8008",
    protocol: "HTTP / HTTPS",
    categories: ["local", "remote"],
    localOS: ["win", "mac", "linux"],
    highlight: "Multi-model graph + vector",
  },
  {
    key: "elasticsearch",
    name: "Elasticsearch",
    runtime: "Bundled-JDK native daemon",
    port: "9200",
    protocol: "HTTP / HTTPS",
    categories: ["local", "remote"],
    localOS: ["win", "mac", "linux"],
    highlight: "Dense vector + BM25",
  },
  {
    key: "opensearch",
    name: "OpenSearch",
    runtime: "Bundled-JDK native daemon",
    port: "9201",
    protocol: "HTTP / HTTPS",
    categories: ["local", "remote"],
    localOS: ["win", "mac", "linux"],
    highlight: "Apache 2.0 k-NN search",
  },
  {
    key: "mariadb",
    name: "MariaDB 11.8 Vector",
    runtime: "Portable mariadbd daemon",
    port: "3306",
    protocol: "mysql:// + TLS",
    categories: ["local", "remote"],
    localOS: ["win", "mac", "linux"],
    highlight: "Native VECTOR column",
  },
  {
    key: "weaviate",
    name: "Weaviate",
    runtime: "Local (macOS/Linux) & Remote",
    port: "8080",
    protocol: "HTTP / HTTPS",
    categories: ["local", "remote"],
    localOS: ["mac", "linux"],
    highlight: "Dynamic schema + hybrid",
  },
  {
    key: "redis_stack",
    name: "Redis Stack",
    runtime: "Local (macOS/Linux) & Remote",
    port: "6379",
    protocol: "FT.SEARCH",
    categories: ["local", "remote"],
    localOS: ["mac", "linux"],
    highlight: "In-memory low-latency k-NN",
  },
  {
    key: "pinecone",
    name: "Pinecone",
    runtime: "Managed cloud adapter",
    port: "443",
    protocol: "HTTPS",
    categories: ["remote"],
    localOS: [],
    highlight: "Serverless cloud indexes",
  },
  {
    key: "milvus",
    name: "Milvus / Zilliz",
    runtime: "Remote cluster adapter",
    port: "19530",
    protocol: "HTTP / HTTPS",
    categories: ["remote"],
    localOS: [],
    highlight: "Billion-scale cluster",
  },
];

export interface EmbeddingDimensionPreset {
  dim: number;
  models: string;
  tier: string;
  useCase: string;
}

export const EMBEDDING_DIMENSIONS: EmbeddingDimensionPreset[] = [
  {
    dim: 384,
    models: "all-MiniLM-L6-v2 · bge-small-en-v1.5",
    tier: "FAST / LIGHTWEIGHT",
    useCase: "Local prototyping, edge search, minimal RAM footprint",
  },
  {
    dim: 768,
    models: "nomic-embed-text · gemini-embedding (MRL) · bge-base",
    tier: "BALANCED LOCAL",
    useCase: "Default Ollama RAG workflows with strong recall & speed",
  },
  {
    dim: 1024,
    models: "mxbai-embed-large · bge-large · voyage-3 · cohere-v3",
    tier: "HIGH PRECISION",
    useCase: "Dense technical docs, codebases, and multilingual retrieval",
  },
  {
    dim: 1536,
    models: "text-embedding-3-small · text-embedding-ada-002",
    tier: "OPENAI STANDARD",
    useCase: "Production SaaS apps & OpenAI-compatible RAG pipelines",
  },
  {
    dim: 3072,
    models: "text-embedding-3-large · gemini-embedding-001",
    tier: "MAX FIDELITY",
    useCase: "Fine-grained semantic ranking and legal/research corpora",
  },
];

export const DISTANCE_METRICS = [
  {
    id: "cosine",
    name: "Cosine Similarity",
    badge: "RECOMMENDED DEFAULT",
    summary:
      "Measures angle between vectors regardless of length. Best default for OpenAI, Gemini, Ollama, Cohere, and Voyage text embeddings.",
  },
  {
    id: "dot",
    name: "Dot Product (Inner Product)",
    badge: "NORMALIZED / FASTEST",
    summary:
      "Fastest inner-product ranking when vectors are already unit-normalized (or when vector magnitude carries importance).",
  },
  {
    id: "l2",
    name: "Euclidean (L2 Distance)",
    badge: "SPATIAL / IMAGE",
    summary:
      "Measures straight-line geometric distance. Common for image embeddings, audio fingerprints, and unnormalized numeric features.",
  },
] as const;

export const ENGINE_WORKLOAD_PICKS = [
  {
    id: "zero-ram",
    label: "Zero Idle RAM",
    summary: "No background daemon—reads directly from local files when queried.",
    engineKeys: ["lancedb", "sqlite_vec", "duckdb"],
  },
  {
    id: "rag-hnsw",
    label: "Dedicated RAG & HNSW",
    summary: "Fast local HNSW indexing with rich JSON payload filters and dynamic schemas.",
    engineKeys: ["qdrant", "chroma", "weaviate"],
  },
  {
    id: "sql-hybrid",
    label: "SQL + Vectors",
    summary: "Keep relational joins, transactions, and vector indexes inside one SQL engine.",
    engineKeys: ["pgvector", "mariadb", "duckdb", "sqlite_vec"],
  },
  {
    id: "fulltext",
    label: "Full-Text + Hybrid",
    summary: "Combine BM25 keyword search, typo tolerance, or in-memory caching with vectors.",
    engineKeys: ["meilisearch", "elasticsearch", "opensearch", "redis_stack"],
  },
  {
    id: "cloud",
    label: "Managed Cloud / Prod",
    summary: "Connect over HTTPS/TLS with OS Keyring tokens and Read-Only production lock.",
    engineKeys: ["pinecone", "milvus", "qdrant", "pgvector"],
  },
] as const;
