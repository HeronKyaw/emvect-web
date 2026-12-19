import { useEffect, useState } from "react";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { BlueprintDivider } from "@/components/BlueprintPrimitives";
import { ComparisonSection } from "@/components/ComparisonSection";
import { DownloadSection } from "@/components/DownloadSection";
import { EnginesSection } from "@/components/EnginesSection";
import { FaqSection } from "@/components/FaqSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { PrivacyPage } from "@/components/PrivacyPage";
import { ReleaseNotesModal } from "@/components/ReleaseNotesModal";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import {
  detectVisitorOS,
  FALLBACK_RELEASE,
  fetchEmvectReleases,
  type ReleaseState,
} from "@/lib/releases";

function readInitialTheme(): "dark" | "light" {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function isPrivacyPath(): boolean {
  if (typeof window === "undefined") return false;
  return window.location.pathname.replace(/\/+$/, "") === "/privacy";
}

export function App() {
  const [theme, setTheme] = useState<"dark" | "light">(readInitialTheme);
  const [onPrivacyPage, setOnPrivacyPage] = useState<boolean>(isPrivacyPath);
  const [visitorOS] = useState(detectVisitorOS);
  const [downloadChannel, setDownloadChannel] = useState<"stable" | "prerelease">("stable");
  const [releaseNotesOpen, setReleaseNotesOpen] = useState(false);
  const [releaseState, setReleaseState] = useState<ReleaseState>({
    stable: FALLBACK_RELEASE,
    prerelease: null,
    latest: FALLBACK_RELEASE,
    isLive: false,
    starsCount: null,
  });

  useEffect(() => {
    let active = true;
    fetchEmvectReleases().then((data) => {
      if (!active) return;
      setReleaseState(data);
      if (!data.stable && data.prerelease) {
        setDownloadChannel("prerelease");
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handlePopState = () => setOnPrivacyPage(isPrivacyPath());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (path: "/" | "/privacy") => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    setOnPrivacyPage(path === "/privacy");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Hero and Footer always stay pinned to Stable (falling back to latest only if no stable exists)
  const heroRelease = releaseState.stable ?? releaseState.latest;

  // Download section channel switch only affects the Download section & its What's New modal
  const downloadRelease =
    downloadChannel === "prerelease" && releaseState.prerelease
      ? releaseState.prerelease
      : releaseState.stable ?? releaseState.latest;

  const handleJumpToPrerelease = () => {
    setDownloadChannel("prerelease");
    document.getElementById("download")?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      const root = document.documentElement;
      root.dataset.theme = next;
      root.classList.toggle("dark", next === "dark");
      root.classList.toggle("light", next === "light");
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute("content", next === "light" ? "#f8fafc" : "#090c12");
      }
      try {
        localStorage.setItem("emvect-web-theme", next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <div className="blueprint-canvas min-h-dvh">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:border focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[var(--text-primary)] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        starsCount={releaseState.starsCount}
      />

      <main id="main-content" tabIndex={-1}>
        {onPrivacyPage ? (
          <PrivacyPage onBackHome={() => navigateTo("/")} />
        ) : (
          <>
            <HeroSection
              release={heroRelease}
              prerelease={releaseState.prerelease}
              onJumpToPrerelease={handleJumpToPrerelease}
              visitorOS={visitorOS}
            />
            <BlueprintDivider coord="Y: 01 // SUBSYSTEMS" />
            <FeaturesSection />
            <BlueprintDivider coord="Y: 01B // INTERFACE TOUR" />
            <ShowcaseSection siteTheme={theme} />
            <BlueprintDivider coord="Y: 02 // ENGINE MATRIX" />
            <EnginesSection />
            <BlueprintDivider coord="Y: 03 // ARCHITECTURE" />
            <ArchitectureSection />
            <BlueprintDivider coord="Y: 03B // CONTAINER VS. NATIVE" />
            <ComparisonSection />
            <BlueprintDivider coord="Y: 04 // DISTRIBUTION" />
            <DownloadSection
              releaseState={releaseState}
              activeRelease={downloadRelease}
              channel={downloadChannel}
              onChannelChange={setDownloadChannel}
              visitorOS={visitorOS}
              onOpenReleaseNotes={() => setReleaseNotesOpen(true)}
            />
            <BlueprintDivider coord="Y: 05 // FIELD MANUAL & FAQ" />
            <FaqSection visitorOS={visitorOS} />
          </>
        )}
      </main>

      <Footer
        versionTag={heroRelease.tag}
        onOpenPrivacy={() => navigateTo("/privacy")}
      />

      <ReleaseNotesModal
        open={releaseNotesOpen}
        onClose={() => setReleaseNotesOpen(false)}
        release={downloadRelease}
      />
    </div>
  );
}
export default App;
