import { useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Architectural blueprint frame with L-shaped corner registration reticles
 * and optional monospace figure/spec label.
 */
export function BlueprintFrame({
  children,
  className,
  label,
  rightLabel,
  accentCorners = false,
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
  rightLabel?: string;
  accentCorners?: boolean;
  interactive?: boolean;
}) {
  const cornerColor = accentCorners
    ? "border-[var(--accent-primary)]"
    : "border-[var(--border-blueprint)]";

  return (
    <div
      className={cn(
        "relative border border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 backdrop-blur-sm transition-colors duration-200",
        interactive &&
          "hover:border-[var(--border-blueprint)] hover:bg-[var(--bg-surface)]",
        className,
      )}
    >
      {/* L-shaped corner registration brackets */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-t-2 border-l-2",
          cornerColor,
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-px -right-px h-2.5 w-2.5 border-t-2 border-r-2",
          cornerColor,
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2",
          cornerColor,
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2",
          cornerColor,
        )}
      />

      {(label || rightLabel) && (
        <div className="flex items-center justify-between gap-3 border-b border-dashed border-[var(--border-subtle)] px-4 py-2 font-mono text-[11px] tracking-wider uppercase text-[var(--text-muted)]">
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 bg-[var(--accent-primary)]" />
            {label}
          </span>
          {rightLabel && (
            <span className="text-[var(--accent-secondary)]">{rightLabel}</span>
          )}
        </div>
      )}

      {children}
    </div>
  );
}

/**
 * Numbered architectural sheet header with crosshair registration mark and dimension rule.
 */
export function SectionHeader({
  sheet,
  code,
  title,
  description,
  headingId,
  className,
}: {
  sheet: string;
  code: string;
  title: string;
  description: string;
  headingId?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-10", className)}>
      <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-xs tracking-widest uppercase">
        <span className="inline-flex items-center gap-2 border border-[var(--border-blueprint)] bg-[var(--bg-surface)] px-2.5 py-1 text-[var(--accent-secondary)]">
          <span className="text-[var(--accent-primary)]">+</span>
          {sheet}
        </span>
        <span className="text-[var(--text-muted)]">// {code}</span>
        <div
          aria-hidden="true"
          className="hidden h-px flex-1 bg-gradient-to-r from-[var(--border-strong)] via-[var(--border-subtle)] to-transparent sm:block"
        />
        <span className="hidden font-mono text-[11px] text-[var(--text-muted)] sm:inline">
          SCALE 1:1
        </span>
      </div>
      <h2
        id={headingId}
        className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl"
      >
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
        {description}
      </p>
    </div>
  );
}

/**
 * Hairline dimension divider between major blueprint sheets.
 */
export function BlueprintDivider({ coord }: { coord: string }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8"
    >
      <span className="font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
        + {coord}
      </span>
      <div className="relative h-2 flex-1">
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[var(--border-subtle)]" />
        <div className="blueprint-ruler absolute inset-x-0 top-0 h-2 opacity-40" />
      </div>
      <span className="font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
        +
      </span>
    </div>
  );
}

/**
 * Copyable monospace terminal command block.
 */
export function CopyCommand({
  command,
  label,
}: {
  command: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback if clipboard API unavailable
    }
  };

  return (
    <div className="mt-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90">
      {label && (
        <div className="border-b border-dashed border-[var(--border-subtle)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          {label}
        </div>
      )}
      <div className="flex items-center justify-between gap-2 px-2.5 py-2">
        <code className="overflow-x-auto font-mono text-[11px] text-[var(--accent-primary-hover)]">
          {command}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy command: ${command}`}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[10px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
        >
          {copied ? (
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
    </div>
  );
}
