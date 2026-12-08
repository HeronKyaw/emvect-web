export type VisitorOS = "windows" | "macos-arm" | "macos-intel" | "linux";

export interface ReleaseAsset {
  name: string;
  url: string;
  sizeBytes?: number;
}

export interface ParsedRelease {
  tag: string;
  version: string;
  name: string;
  publishedAt: string;
  prerelease: boolean;
  htmlUrl: string;
  assets: {
    windowsExe?: ReleaseAsset;
    windowsMsi?: ReleaseAsset;
    macosArm?: ReleaseAsset;
    macosIntel?: ReleaseAsset;
    linuxAppImage?: ReleaseAsset;
    linuxDeb?: ReleaseAsset;
    linuxRpm?: ReleaseAsset;
  };
}

export interface ReleaseState {
  stable: ParsedRelease | null;
  prerelease: ParsedRelease | null;
  latest: ParsedRelease;
  isLive: boolean;
}

export const REPO_URL = "https://github.com/HeronKyaw/emvect";
export const RELEASES_URL = `${REPO_URL}/releases`;

const CACHE_KEY = "emvect-releases-cache-v2";
const CACHE_TTL_MS = 10 * 60 * 1000;

const FALLBACK_VERSION = "0.2.0-beta.2";

export const FALLBACK_RELEASE: ParsedRelease = {
  tag: `v${FALLBACK_VERSION}`,
  version: FALLBACK_VERSION,
  name: `Emvect v${FALLBACK_VERSION}`,
  publishedAt: "",
  prerelease: true,
  htmlUrl: RELEASES_URL,
  assets: {
    windowsExe: {
      name: `Emvect_${FALLBACK_VERSION}_x64-setup.exe`,
      url: RELEASES_URL,
    },
    windowsMsi: {
      name: `Emvect_${FALLBACK_VERSION}_x64_en-US.msi`,
      url: RELEASES_URL,
    },
    macosArm: {
      name: `Emvect_${FALLBACK_VERSION}_aarch64.dmg`,
      url: RELEASES_URL,
    },
    macosIntel: {
      name: `Emvect_${FALLBACK_VERSION}_x64.dmg`,
      url: RELEASES_URL,
    },
    linuxAppImage: {
      name: `Emvect_${FALLBACK_VERSION}_amd64.AppImage`,
      url: RELEASES_URL,
    },
    linuxDeb: {
      name: `Emvect_${FALLBACK_VERSION}_amd64.deb`,
      url: RELEASES_URL,
    },
    linuxRpm: {
      name: `Emvect-${FALLBACK_VERSION}-1.x86_64.rpm`,
      url: RELEASES_URL,
    },
  },
};

export function detectVisitorOS(): VisitorOS {
  if (typeof navigator === "undefined") return "windows";
  const ua = navigator.userAgent.toLowerCase();
  const platform = (
    (navigator as Navigator & { userAgentData?: { platform?: string } })
      .userAgentData?.platform ??
    navigator.platform ??
    ""
  ).toLowerCase();

  if (platform.includes("win") || ua.includes("windows")) {
    return "windows";
  }
  if (platform.includes("mac") || ua.includes("macintosh")) {
    // Default modern Macs to Apple Silicon; Intel option is right beside it
    return "macos-arm";
  }
  if (platform.includes("linux") || ua.includes("linux")) {
    return "linux";
  }
  return "windows";
}

export function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return "";
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

export function formatReleaseDate(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

interface RawGitHubAsset {
  name: string;
  browser_download_url: string;
  size: number;
}

interface RawGitHubRelease {
  tag_name: string;
  name: string;
  published_at: string;
  prerelease: boolean;
  draft: boolean;
  html_url: string;
  assets: RawGitHubAsset[];
}

function parseRelease(raw: RawGitHubRelease): ParsedRelease {
  const version = raw.tag_name.replace(/^v/i, "");
  const assets: ParsedRelease["assets"] = {};

  for (const a of raw.assets ?? []) {
    const lower = a.name.toLowerCase();
    const item: ReleaseAsset = {
      name: a.name,
      url: a.browser_download_url,
      sizeBytes: a.size,
    };

    if (lower.endsWith("-setup.exe") || lower.endsWith(".exe")) {
      assets.windowsExe ??= item;
    } else if (lower.endsWith(".msi")) {
      assets.windowsMsi ??= item;
    } else if (lower.endsWith(".dmg") && (lower.includes("aarch64") || lower.includes("arm64"))) {
      assets.macosArm ??= item;
    } else if (lower.endsWith(".dmg") && (lower.includes("x64") || lower.includes("x86_64"))) {
      assets.macosIntel ??= item;
    } else if (lower.endsWith(".appimage")) {
      assets.linuxAppImage ??= item;
    } else if (lower.endsWith(".deb")) {
      assets.linuxDeb ??= item;
    } else if (lower.endsWith(".rpm")) {
      assets.linuxRpm ??= item;
    }
  }

  return {
    tag: raw.tag_name,
    version,
    name: raw.name || `Emvect ${raw.tag_name}`,
    publishedAt: raw.published_at,
    prerelease: raw.prerelease,
    htmlUrl: raw.html_url || RELEASES_URL,
    assets,
  };
}

/**
 * SemVer 2.0.0 comparison (returns > 0 if a > b, < 0 if a < b, 0 if equal).
 * Stable releases sort higher than pre-releases of the same core version
 * (e.g. 0.2.0 > 0.2.0-beta.2 > 0.1.5).
 */
export function compareSemver(a: string, b: string): number {
  const parse = (raw: string) => {
    const clean = raw.trim().replace(/^v/i, "").split("+")[0];
    const dashIdx = clean.indexOf("-");
    const coreStr = dashIdx === -1 ? clean : clean.slice(0, dashIdx);
    const preStr = dashIdx === -1 ? "" : clean.slice(dashIdx + 1);
    const core = coreStr.split(".").map((n) => Number.parseInt(n, 10) || 0);
    while (core.length < 3) core.push(0);
    const pre = preStr ? preStr.split(".") : [];
    return { core, pre };
  };

  const pa = parse(a);
  const pb = parse(b);

  for (let i = 0; i < 3; i++) {
    if (pa.core[i] !== pb.core[i]) return pa.core[i] - pb.core[i];
  }

  if (pa.pre.length === 0 && pb.pre.length === 0) return 0;
  if (pa.pre.length === 0) return 1;
  if (pb.pre.length === 0) return -1;

  const len = Math.max(pa.pre.length, pb.pre.length);
  for (let i = 0; i < len; i++) {
    const ia = pa.pre[i];
    const ib = pb.pre[i];
    if (ia === undefined) return -1;
    if (ib === undefined) return 1;
    if (ia === ib) continue;

    const na = /^\d+$/.test(ia);
    const nb = /^\d+$/.test(ib);
    if (na && nb) return Number(ia) - Number(ib);
    if (na) return -1;
    if (nb) return 1;
    return ia.localeCompare(ib);
  }
  return 0;
}

export async function fetchEmvectReleases(): Promise<ReleaseState> {
  try {
    const cachedRaw = sessionStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw) as { ts: number; data: ReleaseState };
      if (Date.now() - cached.ts < CACHE_TTL_MS && cached.data?.latest) {
        return cached.data;
      }
    }
  } catch {
    // Ignore storage errors
  }

  try {
    const res = await fetch(
      "https://api.github.com/repos/HeronKyaw/emvect/releases?per_page=10",
      {
        headers: { Accept: "application/vnd.github+json" },
      },
    );
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const list = (await res.json()) as RawGitHubRelease[];
    const published = list.filter((r) => !r.draft);
    if (published.length === 0) throw new Error("No published releases");

    const parsed = published.map(parseRelease);
    const stable =
      parsed
        .filter((r) => !r.prerelease)
        .sort((a, b) => compareSemver(b.version, a.version))[0] ?? null;
    const newestPrerelease =
      parsed
        .filter((r) => r.prerelease)
        .sort((a, b) => compareSemver(b.version, a.version))[0] ?? null;
    const prerelease =
      newestPrerelease &&
      (!stable || compareSemver(newestPrerelease.version, stable.version) > 0)
        ? newestPrerelease
        : null;
    const latest = stable ?? prerelease ?? FALLBACK_RELEASE;

    const state: ReleaseState = {
      stable,
      prerelease,
      latest,
      isLive: true,
    };

    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: state }));
    } catch {
      // Ignore storage errors
    }

    return state;
  } catch {
    return {
      stable: null,
      prerelease: FALLBACK_RELEASE,
      latest: FALLBACK_RELEASE,
      isLive: false,
    };
  }
}

export function getPrimaryDownloadForOS(
  release: ParsedRelease,
  os: VisitorOS,
): { label: string; sublabel: string; url: string; fileName: string; size?: string } {
  switch (os) {
    case "macos-arm": {
      const asset = release.assets.macosArm;
      return {
        label: "Download for macOS",
        sublabel: `Apple Silicon (.dmg) · ${release.tag}`,
        url: asset?.url ?? release.htmlUrl,
        fileName: asset?.name ?? `Emvect_${release.version}_aarch64.dmg`,
        size: formatBytes(asset?.sizeBytes),
      };
    }
    case "macos-intel": {
      const asset = release.assets.macosIntel;
      return {
        label: "Download for macOS",
        sublabel: `Intel x64 (.dmg) · ${release.tag}`,
        url: asset?.url ?? release.htmlUrl,
        fileName: asset?.name ?? `Emvect_${release.version}_x64.dmg`,
        size: formatBytes(asset?.sizeBytes),
      };
    }
    case "linux": {
      const asset = release.assets.linuxAppImage ?? release.assets.linuxDeb;
      return {
        label: "Download for Linux",
        sublabel: `x64 AppImage · ${release.tag}`,
        url: asset?.url ?? release.htmlUrl,
        fileName: asset?.name ?? `Emvect_${release.version}_amd64.AppImage`,
        size: formatBytes(asset?.sizeBytes),
      };
    }
    case "windows":
    default: {
      const asset = release.assets.windowsExe ?? release.assets.windowsMsi;
      return {
        label: "Download for Windows",
        sublabel: `Windows x64 (.exe) · ${release.tag}`,
        url: asset?.url ?? release.htmlUrl,
        fileName: asset?.name ?? `Emvect_${release.version}_x64-setup.exe`,
        size: formatBytes(asset?.sizeBytes),
      };
    }
  }
}
