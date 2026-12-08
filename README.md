# Emvect Web

Official blueprint-styled website for **[Emvect](https://github.com/HeronKyaw/emvect)** — the zero-Docker native vector database manager, runtime supervisor, multi-engine explorer, and 2D/3D visualizer.

**Live Site:** [emvect.wunnakyaw.dev](https://emvect.wunnakyaw.dev)

---

## Highlights

- **Version-Agnostic Live Releases:** Automatically fetches the latest Stable and Pre-release builds, installer assets (`.exe`, `.msi`, `aarch64.dmg`, `x64.dmg`, `.AppImage`, `.deb`, `.rpm`), file sizes, live GitHub star count, and formatted **What's New** release notes from the public GitHub Releases API (cached 10 minutes in `sessionStorage`, with an offline fallback to `/releases/latest`). Publishing a new Emvect release updates the site automatically with zero edits here.
- **OS-Aware Downloads & Channel Isolation:** Auto-detects Windows, macOS, and Linux visitors for the primary Hero CTA (pinned to Stable by default), while the Download section lets users switch between Stable and Pre-release channels independently.
- **Theme-Synced Desktop Showcase & Lightbox:** Full-width HiDPI screenshots of the real Tauri v2 + React 19 desktop app that automatically switch between **Deep Harbor Blueprint (Dark)** and **Architectural Vellum (Light)** modes, complete with a click-to-zoom native `<dialog>` lightbox.
- **Interactive 15-Engine Compatibility Matrix:** Filterable by deployment mode (`Local`, `Embedded`, `Remote`) and OS (`Windows`, `macOS`, `Linux`) with live search, plus an interactive **Engine Picker** and **Embedding Dimensions & Distance Metrics** cheat sheet.
- **Docker vs. Native Comparison & Field Manual FAQ:** Side-by-side runtime comparison, deep-linkable `<details>` FAQ with copyable macOS/Linux commands, and an EmbedBay → Emvect migration guide.
- **Zero Telemetry & Zero Secrets:** 100% static client-side bundle with no analytics, no backend, and no API keys or environment variables required.

---

## Tech Stack

- **Build & Runtime:** Vite 6 · React 19 · TypeScript 5.7
- **Styling:** Tailwind CSS v4 + custom Blueprint CSS tokens aligned with `emvect/frontend/app/styles/theme.css`
- **Icons:** `lucide-react` + custom vector engine brand marks
- **SEO & Security Headers:** `SoftwareApplication` + `FAQPage` JSON-LD, `robots.txt`, `sitemap.xml`, and hardened `vercel.json` headers

---

## Project Structure

```text
emvect-web/
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   ├── robots.txt
│   ├── sitemap.xml
│   └── screenshots/          # Theme-synced desktop captures (*-dark.png / *-light.png)
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── ShowcaseSection.tsx
│   │   ├── EnginesSection.tsx
│   │   ├── ArchitectureSection.tsx
│   │   ├── ComparisonSection.tsx
│   │   ├── DownloadSection.tsx
│   │   ├── FaqSection.tsx
│   │   ├── ReleaseNotesModal.tsx
│   │   └── Footer.tsx
│   ├── data/                 # Engine catalog, feature modules, FAQ entries
│   ├── lib/                  # GitHub Releases API client, SemVer sorter, OS detection
│   └── styles/globals.css    # Deep Harbor Dark & Light Vellum blueprint tokens
├── index.html
└── vercel.json
```

---

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

---

## Updating Desktop Screenshots

The Interface Tour (`ShowcaseSection.tsx`) automatically loads paired dark and light PNGs from `public/screenshots/`:

| View | Dark File | Light File |
| --- | --- | --- |
| Engine Store | `engine-store-dark.png` | `engine-store-light.png` |
| Vector Explorer | `vector-explorer-dark.png` | `vector-explorer-light.png` |
| Search & A/B Compare | `search-compare-dark.png` | `search-compare-light.png` |
| 2D/3D WebGL Visualizer | `webgl-visualizer-dark.png` | `webgl-visualizer-light.png` |
| Create Collection Wizard | `create-collection-dark.png` | `create-collection-light.png` |

---

## License

Released under the [MIT License](LICENSE).
