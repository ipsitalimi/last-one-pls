import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

const MARQUEE_ITEMS = [
  "DIGITAL ARCHITECTS",
  "HIGH-FIDELITY EXPERIENCES",
  "INTERFACE DESIGN",
  "SYSTEM ARCHITECTURE",
  "MOTION & INTERACTION",
  "BRAND STRATEGY",
];

const NAV_LINKS = [
  { label: "Services", href: "#horizontal-services" },
  { label: "Work", href: "#portfolio-matrix" },
  { label: "Philosophy", href: "#philosophy-section" },
];

const DOUBLED = [
  ...MARQUEE_ITEMS.map((t) => ({ text: t, id: `a-${t}` })),
  ...MARQUEE_ITEMS.map((t) => ({ text: t, id: `b-${t}` })),
];

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* ── Navigation ──────────────────────────────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(0,0,0,0.88)",
          backdropFilter: "blur(12px)",
        }}
        data-ocid="nav.panel"
      >
        <a
          href="/#"
          className="font-display text-sm tracking-[0.25em] uppercase text-foreground hover:text-red-pop transition-colors-fast"
          data-ocid="nav.logo_link"
        >
          STUDIO
        </a>

        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors-fast"
              data-ocid={`nav.${item.label.toLowerCase()}_link`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#footer-cta"
          className="hidden md:flex items-center gap-2 font-mono text-xs tracking-widest uppercase border border-foreground px-4 py-2 hover:bg-foreground hover:text-background transition-smooth glitch-hover"
          data-text="[ CONTACT ]"
          data-ocid="nav.contact_button"
        >
          [ CONTACT ]
        </a>
      </header>

      {/* ── Marquee ticker ──────────────────────────────────── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 overflow-hidden py-1.5"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(0,0,0,0.92)",
        }}
      >
        <div
          className="flex whitespace-nowrap animate-marquee"
          style={{ width: "max-content" }}
        >
          {DOUBLED.map((entry) => (
            <span
              key={entry.id}
              className="inline-flex items-center gap-6 mr-12 font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-pop" />
              {entry.text}
            </span>
          ))}
        </div>
      </div>

      {/* ── Page content ────────────────────────────────────── */}
      <main className="pb-8">{children}</main>
    </div>
  );
}
