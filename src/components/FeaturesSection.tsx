import {
  Cpu,
  Layers,
  PackageCheck,
  SearchCode,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BlueprintFrame, SectionHeader } from "@/components/BlueprintPrimitives";
import { FEATURE_MODULES, METRICS, type FeatureModule } from "@/data/features";

function ModuleIcon({ kind }: { kind: FeatureModule["icon"] }) {
  const cls = "h-5 w-5 text-[var(--accent-primary)]";
  switch (kind) {
    case "store":
      return <PackageCheck className={cls} />;
    case "cpu":
      return <Cpu className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "search":
      return <SearchCode className={cls} />;
    case "scatter":
      return <Sparkles className={cls} />;
    case "shield":
      return <ShieldCheck className={cls} />;
  }
}

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* SHEET 01: Key Telemetry Metrics Strip */}
        <div className="mb-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((m) => (
            <BlueprintFrame key={m.code} className="p-5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
                <span>{m.code}</span>
                <span className="text-[var(--accent-secondary)]">+</span>
              </div>
              <div className="mt-2 font-mono text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                {m.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--accent-primary)]">
                {m.label}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {m.detail}
              </p>
            </BlueprintFrame>
          ))}
        </div>

        {/* SHEET 02: Core Subsystems */}
        <SectionHeader
          sheet="SHEET 02"
          code="CORE SUBSYSTEMS"
          title="Everything you need to run, inspect, and benchmark vectors locally."
          description="Purpose-built as a single native desktop workstation so you never juggle Docker Compose files, browser tabs, or throwaway Python scripts."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURE_MODULES.map((mod) => (
            <BlueprintFrame
              key={mod.id}
              label={mod.id}
              rightLabel={mod.specTag}
              interactive
              className="flex flex-col"
            >
              <div className="flex flex-1 flex-col p-5">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center border border-[var(--border-blueprint)] bg-[var(--bg-elevated)]">
                  <ModuleIcon kind={mod.icon} />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
                  {mod.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {mod.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-dashed border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-secondary)]">
                  {mod.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--accent-primary)]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </BlueprintFrame>
          ))}
        </div>
      </div>
    </section>
  );
}
