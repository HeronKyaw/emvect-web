export type EngineCategory = "local" | "embedded" | "remote";

export interface EngineSpec {
  key: string;
  name: string;
  runtime: string;
  port: string;
  protocol: string;
  categories: EngineCategory[];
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
    highlight: "HNSW + Payload Indexes",
  },
  {
    key: "chroma",
    name: "Chroma",
    runtime: "Native CLI daemon",
    port: "8000",
    protocol: "HTTP / HTTPS",
    categories: ["local", "remote"],
    highlight: "Dynamic dimensions",
  },
  {
    key: "pgvector",
    name: "PostgreSQL + pgvector",
    runtime: "Portable postgres + vector ext",
    port: "5432",
    protocol: "postgresql:// + TLS",
    categories: ["local", "remote"],
    highlight: "HNSW & IVFFlat Controls",
  },
  {
    key: "lancedb",
    name: "LanceDB",
    runtime: "Embedded local directory",
    port: "0 MB Idle",
    protocol: "Direct Disk",
    categories: ["embedded"],
    highlight: "Zero-daemon footprint",
  },
  {
    key: "sqlite_vec",
    name: "SQLite + sqlite-vec",
    runtime: "Embedded vec0 virtual table",
    port: "0 MB Idle",
    protocol: "In-Process SQLite",
    categories: ["embedded"],
    highlight: "Single-file vector store",
  },
  {
    key: "duckdb",
    name: "DuckDB + vss",
    runtime: "On-demand embedded CLI",
    port: "0 MB Idle",
    protocol: "Direct Disk",
    categories: ["embedded"],
    highlight: "Analytical vector SQL",
  },
  {
    key: "meilisearch",
    name: "Meilisearch",
    runtime: "Native Rust daemon",
    port: "7700",
    protocol: "HTTP / HTTPS",
    categories: ["local", "remote"],
  },
  {
    key: "surrealdb",
    name: "SurrealDB",
    runtime: "Native daemon + SurrealKV",
    port: "8008",
    protocol: "HTTP / HTTPS",
    categories: ["local", "remote"],
  },
  {
    key: "elasticsearch",
    name: "Elasticsearch",
    runtime: "Bundled-JDK native daemon",
    port: "9200",
    protocol: "HTTP / HTTPS",
    categories: ["local", "remote"],
  },
  {
    key: "opensearch",
    name: "OpenSearch",
    runtime: "Bundled-JDK native daemon",
    port: "9201",
    protocol: "HTTP / HTTPS",
    categories: ["local", "remote"],
  },
  {
    key: "mariadb",
    name: "MariaDB 11.8 Vector",
    runtime: "Portable mariadbd daemon",
    port: "3306",
    protocol: "mysql:// + TLS",
    categories: ["local", "remote"],
  },
  {
    key: "weaviate",
    name: "Weaviate",
    runtime: "Local (macOS/Linux) & Remote",
    port: "8080",
    protocol: "HTTP / HTTPS",
    categories: ["local", "remote"],
  },
  {
    key: "redis_stack",
    name: "Redis Stack",
    runtime: "Local (macOS/Linux) & Remote",
    port: "6379",
    protocol: "FT.SEARCH",
    categories: ["local", "remote"],
  },
  {
    key: "pinecone",
    name: "Pinecone",
    runtime: "Managed cloud adapter",
    port: "443",
    protocol: "HTTPS",
    categories: ["remote"],
  },
  {
    key: "milvus",
    name: "Milvus / Zilliz",
    runtime: "Remote cluster adapter",
    port: "19530",
    protocol: "HTTP / HTTPS",
    categories: ["remote"],
  },
];
