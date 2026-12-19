import { ArrowLeft, ShieldCheck } from "lucide-react";
import { REPO_URL } from "@/lib/releases";

interface PrivacyPageProps {
  onBackHome: () => void;
}

const SECTIONS = [
  {
    id: "01",
    title: "Data Collection",
    body: [
      "Emvect does not collect, track, sell, or share personal information, usage analytics, or telemetry data.",
      "All application settings, database metadata, search history, presets, and local vector database files are stored locally on your device.",
    ],
  },
  {
    id: "02",
    title: "Credentials & Secrets",
    body: [
      "API keys and remote database credentials that you configure in Emvect are stored securely on your device using your operating system's native credential store (Windows Credential Manager, macOS Keychain, or Linux Secret Service).",
      "Credentials are never transmitted to the developer or any Emvect-operated server.",
    ],
  },
  {
    id: "03",
    title: "Network Requests",
    body: [
      "Emvect only makes network requests that you explicitly initiate or enable, including:",
      "• Connecting to remote vector databases or embedding API providers that you configure.",
      "• Downloading local vector database runtime binaries from their official upstream release sources.",
      "• Checking GitHub Releases for new versions of Emvect (and, for Microsoft Store installs, opening the Microsoft Store to update).",
    ],
  },
  {
    id: "04",
    title: "Third-Party Services",
    body: [
      "When you connect Emvect to third-party vector databases or embedding providers (such as OpenAI, Qdrant Cloud, Pinecone, etc.), any data you send to those endpoints is governed by their respective privacy policies.",
    ],
  },
  {
    id: "05",
    title: "Contact",
    body: [
      "If you have questions or concerns about this Privacy Policy, please reach out via the Emvect GitHub repository.",
    ],
  },
];

export function PrivacyPage({ onBackHome }: PrivacyPageProps) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onBackHome();
          }}
          className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Emvect
        </a>
      </div>

      <div className="border border-[var(--border-strong)] bg-[var(--bg-surface)]/85">
        {/* Header */}
        <div className="border-b border-[var(--border-subtle)] p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-[var(--accent-primary)]">
            <ShieldCheck className="h-4 w-4" />
            <span>DOC // PRIVACY POLICY</span>
          </div>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Privacy Policy for Emvect
          </h1>
          <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
            Effective Date: December 20, 2026 · Local-First · Zero Telemetry
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
            Emvect (&ldquo;the App&rdquo;) is a local-first desktop application for managing and
            exploring vector databases, developed by Wunna Kyaw. Your data stays on your machine.
          </p>
        </div>

        {/* Sections */}
        <div className="divide-y divide-[var(--border-subtle)]">
          {SECTIONS.map((section) => (
            <div key={section.id} className="p-6 sm:p-8">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                  {section.id}
                </span>
                <h2 className="text-base font-semibold text-[var(--text-primary)]">
                  {section.title}
                </h2>
              </div>
              <div className="mt-3 space-y-2.5 pl-7 text-sm leading-relaxed text-[var(--text-secondary)]">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.id === "05" && (
                  <p>
                    <a
                      href={REPO_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs text-[var(--accent-primary)] underline decoration-dashed underline-offset-4 hover:opacity-80"
                    >
                      {REPO_URL}
                    </a>
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
