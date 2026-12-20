import {
  AlertTriangle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Laptop,
  Monitor,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import {
  BlueprintFrame,
  CopyCommand,
  SectionHeader,
} from "@/components/BlueprintPrimitives";
import {
  formatBytes,
  formatReleaseDate,
  MICROSOFT_STORE_WEB_URL,
  RELEASES_URL,
  REPO_URL,
  type ParsedRelease,
  type ReleaseState,
  type VisitorOS,
} from "@/lib/releases";
import { cn, handleTabListKeyDown } from "@/lib/utils";

function DownloadButton({
  label,
  meta,
  href,
  primary = false,
  external = false,
}: {
  label: string;
  meta?: string;
  href: string;
  primary?: boolean;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={cn(
        "group flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left transition-colors",
        primary
          ? "bg-[var(--accent-primary)] text-[var(--accent-contrast)] font-semibold hover:bg-[var(--accent-primary-hover)]"
          : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-secondary)]",
      )}
    >
      <span className="min-w-0">
        <span className="block truncate text-xs font-semibold">{label}</span>
        {meta && (
          <span
            className={cn(
              "block truncate font-mono text-[10px]",
              primary ? "text-[var(--accent-contrast)]/80" : "text-[var(--text-muted)]",
            )}
          >
            {meta}
          </span>
        )}
      </span>
      {external ? (
        <ExternalLink className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
      ) : (
        <Download className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-y-0.5" />
      )}
    </a>
  );
}

export function DownloadSection({
  releaseState,
  activeRelease,
  channel,
  onChannelChange,
  visitorOS,
  onOpenReleaseNotes,
}: {
  releaseState: ReleaseState;
  activeRelease: ParsedRelease;
  channel: "stable" | "prerelease";
  onChannelChange: (next: "stable" | "prerelease") => void;
  visitorOS: VisitorOS;
  onOpenReleaseNotes: () => void;
}) {
  const hasBothChannels = Boolean(releaseState.stable && releaseState.prerelease);

  const publishedDate = formatReleaseDate(activeRelease.publishedAt);
  const isWin = visitorOS === "windows";
  const isMac = visitorOS === "macos-arm" || visitorOS === "macos-intel";
  const isLinux = visitorOS === "linux";

  return (
    <section id="download" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sheet="SHEET 04"
          code="DISTRIBUTION & INSTALLERS"
          title="Download Emvect"
          description="Native installers built directly from tagged commits in GitHub Actions. Pick your platform below—or opt into Pre-release builds anytime from Settings inside the app."
        />

        {/* Release Status & Channel Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="inline-flex items-center gap-2 font-semibold text-[var(--text-primary)]">
              <span className="inline-block h-2 w-2 rounded-full bg-[var(--status-running)]" />
              {activeRelease.tag}
            </span>
            {activeRelease.prerelease ? (
              <span className="border border-[var(--status-starting)]/40 bg-[var(--status-starting)]/12 px-2 py-0.5 text-[10px] text-[var(--status-starting)]">
                PRE-RELEASE BETA
              </span>
            ) : (
              <span className="border border-[var(--status-running)]/40 bg-[var(--status-running)]/12 px-2 py-0.5 text-[10px] text-[var(--status-running)]">
                STABLE RELEASE
              </span>
            )}
            {publishedDate && (
              <span className="text-[var(--text-muted)]">Released {publishedDate}</span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasBothChannels && (
              <div
                role="tablist"
                aria-label="Release channel"
                className="inline-flex border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5 font-mono text-[11px]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={channel === "stable"}
                  tabIndex={channel === "stable" ? 0 : -1}
                  onClick={() => onChannelChange("stable")}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(
                      e,
                      ["stable", "prerelease"] as const,
                      0,
                      onChannelChange,
                    )
                  }
                  className={cn(
                    "cursor-pointer px-2.5 py-1 transition-colors",
                    channel === "stable"
                      ? "bg-[var(--accent-primary)] font-semibold text-[var(--accent-contrast)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  )}
                >
                  Stable ({releaseState.stable?.tag})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={channel === "prerelease"}
                  tabIndex={channel === "prerelease" ? 0 : -1}
                  onClick={() => onChannelChange("prerelease")}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(
                      e,
                      ["stable", "prerelease"] as const,
                      1,
                      onChannelChange,
                    )
                  }
                  className={cn(
                    "cursor-pointer px-2.5 py-1 transition-colors",
                    channel === "prerelease"
                      ? "bg-[var(--accent-primary)] font-semibold text-[var(--accent-contrast)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  )}
                >
                  Pre-release ({releaseState.prerelease?.tag})
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onOpenReleaseNotes}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--border-blueprint)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--accent-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)]"
            >
              <FileText className="h-3.5 w-3.5" />
              What&apos;s New
            </button>

            <a
              href={activeRelease.htmlUrl || RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-secondary)] hover:text-[var(--accent-primary-hover)]"
            >
              GitHub Release
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* 3 Platform Cards */}
        <div className="grid gap-5 lg:grid-cols-3">
          {/* Windows */}
          <BlueprintFrame
            label="TARGET // WIN-X64"
            rightLabel={isWin ? "DETECTED OS" : "PRIMARY"}
            accentCorners={isWin}
            className="flex flex-col"
          >
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border-blueprint)] bg-[var(--bg-elevated)] text-[var(--accent-secondary)]">
                  <Monitor className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">Windows</h3>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    Windows 10 / 11 (x86_64)
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <DownloadButton
                  primary
                  external
                  label="Microsoft Store — Recommended"
                  meta="Signed MSIX · No SmartScreen · Auto-updates"
                  href={MICROSOFT_STORE_WEB_URL}
                />
                <DownloadButton
                  label="NSIS Installer (.exe)"
                  meta={
                    activeRelease.assets.windowsExe
                      ? `Per-user, no admin prompt${
                          activeRelease.assets.windowsExe.sizeBytes
                            ? ` · ${formatBytes(activeRelease.assets.windowsExe.sizeBytes)}`
                            : ""
                        }`
                      : "Per-user installer on GitHub Releases"
                  }
                  href={activeRelease.assets.windowsExe?.url ?? activeRelease.htmlUrl}
                />
                {activeRelease.assets.windowsMsi && (
                  <DownloadButton
                    label="MSI Enterprise Installer (.msi)"
                    meta={`WiX package${
                      activeRelease.assets.windowsMsi.sizeBytes
                        ? ` · ${formatBytes(activeRelease.assets.windowsMsi.sizeBytes)}`
                        : ""
                    }`}
                    href={activeRelease.assets.windowsMsi.url}
                  />
                )}
              </div>

              <div className="mt-auto pt-5">
                <div className="border border-dashed border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase text-[var(--status-starting)]">
                    <AlertTriangle className="h-3 w-3" />
                    SmartScreen Note
                  </div>
                  Microsoft Store builds are signed with no SmartScreen prompt. Direct{" "}
                  <code className="font-mono">.exe</code> / <code className="font-mono">.msi</code>{" "}
                  installers are unsigned—if SmartScreen appears, click{" "}
                  <strong>More info → Run anyway</strong>.
                </div>
              </div>
            </div>
          </BlueprintFrame>

          {/* macOS */}
          <BlueprintFrame
            label="TARGET // DARWIN"
            rightLabel={isMac ? "DETECTED OS · BETA" : "BETA"}
            accentCorners={isMac}
            className="flex flex-col"
          >
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border-blueprint)] bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
                  <Laptop className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">macOS</h3>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    Apple Silicon &amp; Intel (.dmg)
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <DownloadButton
                  primary={isMac}
                  label="Apple Silicon (.dmg — aarch64)"
                  meta={
                    activeRelease.assets.macosArm?.sizeBytes
                      ? `M1 / M2 / M3 / M4 · ${formatBytes(activeRelease.assets.macosArm.sizeBytes)}`
                      : "M1 / M2 / M3 / M4 Macs"
                  }
                  href={activeRelease.assets.macosArm?.url ?? activeRelease.htmlUrl}
                />
                <DownloadButton
                  label="Intel Mac (.dmg — x64)"
                  meta={
                    activeRelease.assets.macosIntel?.sizeBytes
                      ? `x86_64 · ${formatBytes(activeRelease.assets.macosIntel.sizeBytes)}`
                      : "x86_64 Macs"
                  }
                  href={activeRelease.assets.macosIntel?.url ?? activeRelease.htmlUrl}
                />
              </div>

              <div className="mt-auto pt-4">
                <CopyCommand
                  label="First-launch quarantine clear (unsigned build)"
                  command="xattr -cr /Applications/Emvect.app"
                />
                <a
                  href="#faq-macos-install"
                  className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent-secondary)] underline decoration-dashed underline-offset-4 hover:text-[var(--accent-primary-hover)]"
                >
                  Mac says &ldquo;damaged&rdquo; or &ldquo;unverified&rdquo;? Step-by-step guide →
                </a>
              </div>
            </div>
          </BlueprintFrame>

          {/* Linux */}
          <BlueprintFrame
            label="TARGET // LINUX-X64"
            rightLabel={isLinux ? "DETECTED OS · BETA" : "BETA"}
            accentCorners={isLinux}
            className="flex flex-col"
          >
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border-blueprint)] bg-[var(--bg-elevated)] text-[var(--accent-ai)]">
                  <Terminal className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">Linux</h3>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    x86_64 · AppImage / DEB / RPM
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <DownloadButton
                  primary={isLinux}
                  label="Universal AppImage (.AppImage)"
                  meta={
                    activeRelease.assets.linuxAppImage?.sizeBytes
                      ? `Ubuntu, Fedora, Arch, openSUSE · ${formatBytes(
                          activeRelease.assets.linuxAppImage.sizeBytes,
                        )}`
                      : "Ubuntu, Fedora, Arch, openSUSE"
                  }
                  href={activeRelease.assets.linuxAppImage?.url ?? activeRelease.htmlUrl}
                />
                <div className="grid grid-cols-2 gap-2">
                  <DownloadButton
                    label="Debian / Ubuntu"
                    meta=".deb package"
                    href={activeRelease.assets.linuxDeb?.url ?? activeRelease.htmlUrl}
                  />
                  <DownloadButton
                    label="Fedora / RHEL"
                    meta=".rpm package"
                    href={activeRelease.assets.linuxRpm?.url ?? activeRelease.htmlUrl}
                  />
                </div>
              </div>

              <div className="mt-auto pt-5">
                <div className="border border-dashed border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  Uses native <code>libsecret</code> (Secret Service) for credentials and
                  POSIX process groups for clean engine shutdown.
                </div>
              </div>
            </div>
          </BlueprintFrame>
        </div>

        {/* Release Integrity Strip */}
        <BlueprintFrame className="mt-6 p-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-2 text-[var(--text-primary)]">
                <ShieldCheck className="h-4 w-4 text-[var(--accent-primary)]" />
                <strong>Release Integrity</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--status-running)]" />
                Ed25519-signed in-app updates
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--status-running)]" />
                SHA-256 verified Engine Store binaries
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--status-running)]" />
                GitHub Actions CI builds
              </span>
            </div>
            <a
              href={`${REPO_URL}/blob/main/CODE_SIGNING_POLICY.md`}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs text-[var(--accent-secondary)] underline decoration-dashed underline-offset-4 hover:text-[var(--accent-primary-hover)]"
            >
              CODE_SIGNING_POLICY.md
            </a>
          </div>
        </BlueprintFrame>
      </div>
    </section>
  );
}
