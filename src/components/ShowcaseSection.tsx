import { useEffect, useRef, useState } from "react";
import {
  Camera,
  Layers,
  Maximize2,
  Moon,
  PackageCheck,
  SearchCode,
  SlidersHorizontal,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { BlueprintFrame, SectionHeader } from "@/components/BlueprintPrimitives";
import { cn, handleTabListKeyDown } from "@/lib/utils";

interface ShowcaseSlide {
  id: string;
  code: string;
  label: string;
  title: string;
  description: string;
  highlights: string[];
  icon: typeof Layers;
}

const SLIDES: ShowcaseSlide[] = [
  {
    id: "engine-store",
    code: "VIEW-01",
    label: "Engine Store",
    title: "One-Click Native Engine Store",
    description:
      "Install and manage 15 local, embedded, and remote vector engines with OS/architecture compatibility badges, version pickers, and SHA-256 verified background downloads.",
    highlights: [
      "OS & arch badges (Win / macOS / Linux)",
      "Pause, resume & stop downloads in top bar",
      "Clean per-version storage management",
    ],
    icon: PackageCheck,
  },
  {
    id: "vector-explorer",
    code: "VIEW-02",
    label: "Vector Explorer",
    title: "Multi-Tab Vector Explorer & Inspector",
    description:
      "Browse virtualized records, inspect JSON payloads and raw vector dimensions, manage HNSW/IVFFlat & Qdrant payload indexes, and lock production connections to Read-Only.",
    highlights: [
      "Interactive breadcrumbs & resizable sidebar",
      "Inline record inspector & bulk confirmation guards",
      "Seamless local + remote cluster tabs",
    ],
    icon: Layers,
  },
  {
    id: "search-compare",
    code: "VIEW-03",
    label: "Search & A/B",
    title: "Semantic Search Playground & A/B Compare",
    description:
      "Embed plain-text queries via Ollama, OpenAI-compat, Gemini, Cohere, Voyage, or TEI—compare latency and top-K overlap across two collections side by side.",
    highlights: [
      "Reusable search presets & query history",
      "Score distribution telemetry & metadata filters",
      "Copy Python, TypeScript, C#, SQL & curl snippets",
    ],
    icon: SearchCode,
  },
  {
    id: "webgl-visualizer",
    code: "VIEW-04",
    label: "2D/3D Visualizer",
    title: "Rust-Native 2D/3D WebGL Cluster Map",
    description:
      "Project high-dimensional embeddings directly in Rust using power-iteration PCA and UMAP, then orbit, filter, and inspect cluster neighborhoods at 60fps.",
    highlights: [
      "Zero Python or Jupyter notebook setup",
      "Color-code clusters by any payload field",
      "Click any point to inspect full vector & metadata",
    ],
    icon: Sparkles,
  },
  {
    id: "create-collection",
    code: "VIEW-05",
    label: "Collection Wizard",
    title: "Smart Create Collection Wizard & Presets",
    description:
      "Auto-match dimensions from your default Embedding Profile, pick quick presets (384–3072d), and choose Cosine, Dot Product, or Euclidean L2 with live contextual guidance.",
    highlights: [
      "Quick dimension pills & model cheat sheet",
      "Engine-specific dynamic-dimension notices",
      "Instant profile sync for zero mismatch errors",
    ],
    icon: SlidersHorizontal,
  },
];

export function ShowcaseSection({ siteTheme }: { siteTheme: "dark" | "light" }) {
  const [activeId, setActiveId] = useState(SLIDES[0].id);
  const [previewTheme, setPreviewTheme] = useState<"dark" | "light">(siteTheme);
  const [missingImages, setMissingImages] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  // Sync preview theme whenever the user toggles the main site theme
  useEffect(() => {
    setPreviewTheme(siteTheme);
  }, [siteTheme]);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (lightboxOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightboxOpen]);

  const activeSlide = SLIDES.find((s) => s.id === activeId) ?? SLIDES[0];
  const imgSrc = `/screenshots/${activeSlide.id}-${previewTheme}.png`;
  const isMissing = Boolean(missingImages[imgSrc]);

  return (
    <section id="showcase" aria-labelledby="showcase-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sheet="SHEET 01B"
          code="DESKTOP INTERFACE TOUR"
          headingId="showcase-heading"
          title="Inside the Emvect desktop studio."
          description="Explore the real Tauri v2 + React 19 interface in both Deep Harbor Dark and Architectural Light themes. Click any screenshot to inspect it full-screen."
        />

        <BlueprintFrame
          label={`FIG 01B // ${activeSlide.code} · ${activeSlide.label.toUpperCase()}`}
          rightLabel={`THEME: ${previewTheme.toUpperCase()}`}
          accentCorners
          className="overflow-hidden"
        >
          {/* Top Tabs + Theme Preview Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 px-4 py-2.5">
            <div
              role="tablist"
              aria-label="Emvect desktop screenshots"
              className="flex flex-wrap gap-1.5"
            >
              {SLIDES.map((slide, idx) => {
                const Icon = slide.icon;
                const active = slide.id === activeSlide.id;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setActiveId(slide.id)}
                    onKeyDown={(e) =>
                      handleTabListKeyDown(e, SLIDES, idx, (next) => setActiveId(next.id))
                    }
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] transition-colors",
                      active
                        ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/14 font-semibold text-[var(--text-primary)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                    <span>{slide.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Dark / Light Preview Switch */}
            <div
              role="group"
              aria-label="Screenshot theme preview"
              className="inline-flex border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5 font-mono text-[10px]"
            >
              <button
                type="button"
                aria-pressed={previewTheme === "dark"}
                onClick={() => setPreviewTheme("dark")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1 px-2.5 py-1 transition-colors",
                  previewTheme === "dark"
                    ? "bg-[var(--accent-primary)] font-semibold text-[var(--accent-contrast)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
                )}
              >
                <Moon className="h-3 w-3" />
                Dark
              </button>
              <button
                type="button"
                aria-pressed={previewTheme === "light"}
                onClick={() => setPreviewTheme("light")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1 px-2.5 py-1 transition-colors",
                  previewTheme === "light"
                    ? "bg-[var(--accent-primary)] font-semibold text-[var(--accent-contrast)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
                )}
              >
                <Sun className="h-3 w-3" />
                Light
              </button>
            </div>
          </div>

          {/* Full-Width Screenshot Stage + Bottom Caption Strip */}
          <div>
            <div className="blueprint-inset-grid relative flex items-center justify-center p-3 sm:p-5">
              {!isMissing ? (
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Zoom ${activeSlide.title} screenshot`}
                  className="group relative block w-full cursor-zoom-in overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-canvas)] shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)]"
                >
                  <img
                    key={imgSrc}
                    src={imgSrc}
                    width={2560}
                    height={1528}
                    alt={`${activeSlide.title} — Emvect ${previewTheme} theme`}
                    loading="lazy"
                    decoding="async"
                    onError={() =>
                      setMissingImages((prev) => ({ ...prev, [imgSrc]: true }))
                    }
                    className="block h-auto w-full"
                  />
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[var(--border-blueprint)] bg-[var(--bg-canvas)]/90 px-2.5 py-1 font-mono text-[10px] text-[var(--text-primary)] opacity-85 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3 text-[var(--accent-primary)]" />
                    Click to inspect full size
                  </span>
                </button>
              ) : (
                <div className="flex aspect-[2560/1528] w-full flex-col items-center justify-center border border-dashed border-[var(--border-blueprint)] bg-[var(--bg-canvas)]/85 p-6 text-center">
                  <span className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-blueprint)] bg-[var(--bg-surface)] text-[var(--accent-primary)]">
                    <Camera className="h-5 w-5" />
                  </span>
                  <div className="mt-3 font-mono text-xs font-semibold text-[var(--text-primary)]">
                    Screenshot slot ready: {activeSlide.label} ({previewTheme})
                  </div>
                  <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--text-secondary)]">
                    Save a capture of Emvect here to populate this view automatically
                    with click-to-zoom lightbox support:
                  </p>
                  <code className="mt-3 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--accent-secondary)]">
                    public{imgSrc}
                  </code>
                </div>
              )}
            </div>

            <div className="grid gap-5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-[var(--accent-secondary)]">
                  <span>{activeSlide.code} // DESKTOP CAPTURE</span>
                  <span className="text-[var(--border-strong)]">·</span>
                  <span className="text-[var(--text-muted)]">
                    {SLIDES.findIndex((s) => s.id === activeSlide.id) + 1} / {SLIDES.length}
                  </span>
                </div>
                <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[var(--text-primary)]">
                  {activeSlide.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeSlide.description}
                </p>
              </div>

              <ul className="space-y-2 border-t border-dashed border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-secondary)] lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                {activeSlide.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--accent-primary)]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </BlueprintFrame>
      </div>

      {/* Native <dialog> Lightbox */}
      <dialog
        ref={lightboxRef}
        onClose={() => setLightboxOpen(false)}
        onClick={(e) => {
          if (e.target === lightboxRef.current) {
            setLightboxOpen(false);
          }
        }}
        aria-label={`${activeSlide.title} full-screen screenshot`}
        className="blueprint-dialog m-auto w-[min(96vw,92rem)] max-h-[94dvh] overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 font-mono text-xs">
          <span>
            {activeSlide.code} // {activeSlide.title} ({previewTheme})
          </span>
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close full-screen preview"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[88dvh] overflow-auto bg-[var(--bg-canvas)] p-2">
          <img
            src={imgSrc}
            width={2560}
            height={1528}
            alt={`${activeSlide.title} — Emvect ${previewTheme} theme`}
            className="mx-auto block h-auto max-h-[85dvh] w-auto object-contain"
          />
        </div>
      </dialog>
    </section>
  );
}
