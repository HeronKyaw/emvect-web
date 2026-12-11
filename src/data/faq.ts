export type FaqCategory = "all" | "installation" | "engines" | "security";

export interface FaqStep {
  title: string;
  detail: string;
  command?: string;
  commandLabel?: string;
}

export interface FaqItem {
  id: string;
  code: string;
  category: Exclude<FaqCategory, "all">;
  categoryLabel: string;
  question: string;
  featuredBadge?: string;
  defaultOpen?: boolean;
  paragraphs: string[];
  steps?: FaqStep[];
  command?: string;
  commandLabel?: string;
  note?: {
    title: string;
    body: string;
  };
  link?: {
    label: string;
    href: string;
    external?: boolean;
  };
}

export const FAQ_CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: "all", label: "All Questions" },
  { id: "installation", label: "Installation & OS" },
  { id: "engines", label: "Engines & Runtime" },
  { id: "security", label: "Security & Privacy" },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-macos-install",
    code: "FAQ-01",
    category: "installation",
    categoryLabel: "macOS Guide",
    featuredBadge: "MACOS INSTALL GUIDE",
    defaultOpen: true,
    question:
      'macOS says "Emvect is damaged" or "cannot be verified" — how do I install it?',
    paragraphs: [
      "Emvect is a free, MIT-licensed open-source app built directly in GitHub Actions without a paid Apple Developer ID notarization certificate. When your browser downloads the .dmg, macOS attaches a com.apple.quarantine flag—on macOS Sequoia (15+) and newer, Gatekeeper blocks unsigned apps with a 'damaged and can't be opened' or 'cannot be verified' warning even though the app itself is completely intact.",
      "Follow these three steps once after downloading to install and launch Emvect cleanly:",
    ],
    steps: [
      {
        title: "1. Download the matching architecture (.dmg)",
        detail:
          "Pick Apple Silicon (aarch64) for M1 / M2 / M3 / M4 Macs, or Intel (x64) for older Intel Macs. Check via Apple menu → About This Mac if unsure.",
      },
      {
        title: "2. Drag Emvect.app into /Applications",
        detail:
          "Double-click the downloaded .dmg and drag Emvect.app into your Applications folder. Do not launch Emvect directly from inside the mounted disk image.",
      },
      {
        title: "3. Clear the browser quarantine attribute (works on all macOS versions)",
        detail:
          "Open Terminal (press Cmd + Space, type Terminal, press Enter), paste the command below, and press Enter. Then launch Emvect from Applications or Spotlight.",
        command: "xattr -cr /Applications/Emvect.app",
        commandLabel: "Run once in Terminal",
      },
    ],
    note: {
      title: "Prefer not to use Terminal?",
      body: "If macOS shows 'Apple could not verify Emvect' (rather than 'damaged'), try opening Emvect once, click Done, then go to System Settings → Privacy & Security, scroll to the Security section, and click Open Anyway. On macOS Sequoia, if the 'damaged' dialog appears, the single xattr command above is the fastest reliable fix.",
    },
    link: {
      label: "Read CODE_SIGNING_POLICY.md",
      href: "https://github.com/HeronKyaw/emvect/blob/main/CODE_SIGNING_POLICY.md",
      external: true,
    },
  },
  {
    id: "faq-windows-smartscreen",
    code: "FAQ-02",
    category: "installation",
    categoryLabel: "Windows",
    question:
      'Windows SmartScreen says "Windows protected your PC" — is it safe to run?',
    paragraphs: [
      "Yes. Community open-source releases are distributed without a commercial Authenticode signing certificate, which causes Windows Defender SmartScreen to warn on newly published builds until they accumulate reputation.",
      "Every official installer (.exe and .msi) is compiled directly from public tagged commits in GitHub Actions. Click More info → Run anyway on the SmartScreen prompt, or verify the SHA-256 digest on the GitHub Release page before launching.",
    ],
    note: {
      title: "NSIS (.exe) vs. MSI (.msi)",
      body: "Use the NSIS .exe installer for personal workstations—it installs per-user with no UAC admin prompt and preserves your local database directories during upgrades. Use the WiX .msi for scripted or enterprise IT rollouts.",
    },
  },
  {
    id: "faq-linux-install",
    code: "FAQ-03",
    category: "installation",
    categoryLabel: "Linux",
    question: "Which Linux package should I pick, and how do I run the AppImage?",
    paragraphs: [
      "Emvect ships three x86_64 Linux artifacts built on ubuntu-22.04 for broad glibc compatibility: a universal .AppImage (Ubuntu, Fedora, Arch, openSUSE), a .deb package for Debian/Ubuntu, and an .rpm package for Fedora/RHEL.",
      "If you choose the universal AppImage, mark it executable once and launch it from your terminal or desktop launcher:",
    ],
    command: "chmod +x Emvect_*_amd64.AppImage && ./Emvect_*_amd64.AppImage",
    commandLabel: "Make AppImage executable & launch",
    note: {
      title: "Keyring requirement on Linux",
      body: "Emvect stores remote API tokens in your desktop's native Secret Service (libsecret / GNOME Keyring / KWallet). Make sure a Secret Service daemon is active if you connect to authenticated remote clusters.",
    },
  },
  {
    id: "faq-zero-containers",
    code: "FAQ-04",
    category: "engines",
    categoryLabel: "Native Runtime",
    question: "Do I need a container runtime, VM, or Python installed?",
    paragraphs: [
      "No. Emvect downloads and supervises native database binaries directly on your operating system—no container daemon, no Linux VM, and no 2–4 GB idle memory reservation.",
      "The built-in 2D/3D vector visualizer computes PCA and UMAP projections natively in Rust, so you don't need Python, Jupyter, or scikit-learn either.",
    ],
  },
  {
    id: "faq-supported-engines",
    code: "FAQ-05",
    category: "engines",
    categoryLabel: "Engine Matrix",
    question: "Which vector databases run locally vs. remotely?",
    paragraphs: [
      "Emvect supports 15 vector engines across three tiers: native local daemons (Qdrant, Chroma, PostgreSQL + pgvector, Meilisearch, SurrealDB, Elasticsearch, OpenSearch, MariaDB 11.8 Vector—plus local Weaviate and Redis Stack on macOS and Linux), zero-RAM embedded stores (LanceDB, SQLite + sqlite-vec, DuckDB + vss), and remote cloud/cluster adapters (Pinecone, Milvus / Zilliz, plus remote HTTP/TLS connections to all supported engines).",
      "Engine binaries are never bundled inside the Emvect installer. Instead, you install only the engines and versions you want on demand from the in-app Engine Store.",
    ],
  },
  {
    id: "faq-storage-ram",
    code: "FAQ-06",
    category: "engines",
    categoryLabel: "Storage & RAM",
    question: "Where are my databases stored, and how does Emvect keep RAM usage low?",
    paragraphs: [
      "All engine binaries, instance data directories, and local metadata live in your OS app-data folder: ~/Library/Application Support/com.emvect.app on macOS, %LOCALAPPDATA%\\com.emvect.app on Windows, and ~/.local/share/com.emvect.app on Linux.",
      "Closing the Emvect window minimizes it to the System Tray and destroys the WebView UI process to reclaim frontend RAM while your databases keep running. You can also set per-instance Idle Auto-Stop timers and remove unused engine versions anytime in Settings → Storage.",
    ],
  },
  {
    id: "faq-privacy-keyring",
    code: "FAQ-07",
    category: "security",
    categoryLabel: "Zero Telemetry",
    question: "Does Emvect collect telemetry, and how are my API keys stored?",
    paragraphs: [
      "Emvect collects zero telemetry, zero analytics, and zero crash reports. It only makes outbound network requests when you explicitly install an engine from the Engine Store, check for app updates, or connect to a remote database or embedding API you configured.",
      "All remote cluster tokens and embedding provider keys (Ollama, OpenAI-compatible, Gemini, Cohere, Voyage AI, HuggingFace TEI) are stored strictly in your OS native keyring—macOS Keychain, Windows Credential Manager, or Linux Secret Service—and are never written in plaintext to SQLite or log files.",
    ],
  },
  {
    id: "faq-updates-integrity",
    code: "FAQ-08",
    category: "security",
    categoryLabel: "Release Integrity",
    question: "How do updates work, and how are downloads verified?",
    paragraphs: [
      "In-app self-updates are delivered via tauri-plugin-updater, cryptographically signed with Emvect's Ed25519 release key, and verified against the bundled public key before installation. Your local instances and data directories remain untouched across upgrades.",
      "Every local database archive downloaded through the Engine Store is fetched directly from its official upstream HTTPS release URL and checked against a pinned SHA-256 digest before extraction. You can switch between Stable and Pre-release update channels anytime in Settings.",
    ],
  },
  {
    id: "faq-license",
    code: "FAQ-09",
    category: "security",
    categoryLabel: "Licensing",
    question: "Is Emvect free and open source? Can I use it at work?",
    paragraphs: [
      "Yes. Emvect is 100% free and released under the permissive MIT License for both personal and commercial use. You can inspect the full Rust and React source code, audit the build workflows, or contribute pull requests on GitHub.",
    ],
    link: {
      label: "View source on GitHub",
      href: "https://github.com/HeronKyaw/emvect",
      external: true,
    },
  },
  {
    id: "faq-embedbay-migration",
    code: "FAQ-10",
    category: "installation",
    categoryLabel: "Migration",
    question: "Upgrading from EmbedBay? Will my local databases and API keys migrate?",
    paragraphs: [
      "Yes. Emvect (formerly EmbedBay) includes a built-in, guided full-screen migration screen that runs automatically on first launch when an existing com.embedbay.app installation is detected.",
      "It moves your app.db metadata, downloaded engine binaries (bin/), local vector database instances (instances/), OS Keyring credentials, and startup settings to com.emvect.app with zero data loss, then cleans up the legacy folder once verified.",
    ],
    note: {
      title: "Automatic Path & Keyring Rewriting",
      body: "You do not need to re-download engines or re-enter remote cluster API keys. Existing DuckDB, SQLite-vec, LanceDB, Qdrant, Chroma, and PostgreSQL instances continue running cleanly after migration.",
    },
  },
];
