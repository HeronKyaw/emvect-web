import { useEffect, useState } from "react";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { BlueprintDivider } from "@/components/BlueprintPrimitives";
import { DownloadSection } from "@/components/DownloadSection";
import { EnginesSection } from "@/components/EnginesSection";
import { FaqSection } from "@/components/FaqSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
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

export function App() {
  const [theme, setTheme] = useState<"dark" | "light">(readInitialTheme);
  const [visitorOS] = useState(detectVisitorOS);
  const [channel, setChannel] = useState<"stable" | "prerelease">("stable");
  const [releaseState, setReleaseState] = useState<ReleaseState>({
    stable: null,
    prerelease: FALLBACK_RELEASE,
    latest: FALLBACK_RELEASE,
    isLive: false,
  });

  useEffect(() => {
    let active = true;
    fetchEmvectReleases().then((data) => {
      if (!active) return;
      setReleaseState(data);
      if (!data.stable && data.prerelease) {
        setChannel("prerelease");
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const activeRelease =
    channel === "prerelease" && releaseState.prerelease
      ? releaseState.prerelease
      : releaseState.stable ?? releaseState.latest;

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
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        versionTag={activeRelease.tag}
      />
      <main>
        <HeroSection release={activeRelease} visitorOS={visitorOS} />
        <BlueprintDivider coord="Y: 01 // SUBSYSTEMS" />
        <FeaturesSection />
        <BlueprintDivider coord="Y: 02 // ENGINE MATRIX" />
        <EnginesSection />
        <BlueprintDivider coord="Y: 03 // ARCHITECTURE" />
        <ArchitectureSection />
        <BlueprintDivider coord="Y: 04 // DISTRIBUTION" />
        <DownloadSection
          releaseState={releaseState}
          activeRelease={activeRelease}
          channel={channel}
          onChannelChange={setChannel}
          visitorOS={visitorOS}
        />
        <BlueprintDivider coord="Y: 05 // FIELD MANUAL & FAQ" />
        <FaqSection visitorOS={visitorOS} />
      </main>
      <Footer versionTag={activeRelease.tag} />
    </div>
  );
}
export default App;
