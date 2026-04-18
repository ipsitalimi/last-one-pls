import { useState } from "react";

const PROJECTS = [
  {
    id: 1,
    title: "Nature's Grace",
    category: "Wellness & Mindfulness App",
    year: "2024",
    index: "001",
    description:
      "A calming digital sanctuary. Biometric-aware interfaces that respond to the user's state of mind, with adaptive color palettes and breath-guided navigation flows.",
    color: "#1a1a1a",
    accent: "rgba(255,255,255,0.06)",
  },
  {
    id: 2,
    title: "[AI Co Name]",
    category: "AI Automation & Logic",
    year: "2024",
    index: "002",
    description:
      "Enterprise-grade AI pipeline visualization. Real-time node graphs, inference monitoring dashboards, and a design language that makes complexity legible.",
    color: "#0d0d0d",
    accent: "rgba(255,0,51,0.08)",
  },
  {
    id: 3,
    title: "The Pulse",
    category: "Event Management & Strategy",
    year: "2023",
    index: "003",
    description:
      "Live event orchestration at scale. Multi-venue coordination, real-time attendee flows, and an ops dashboard built for high-stakes moments.",
    color: "#111111",
    accent: "rgba(255,255,255,0.04)",
  },
  {
    id: 4,
    title: "Iron + Form",
    category: "High-Performance Fitness Concept",
    year: "2023",
    index: "004",
    description:
      "Athletic identity made digital. Progress tracking, personalized coaching flows, and a brutalist aesthetic that mirrors the discipline of the sport.",
    color: "#0a0a0a",
    accent: "rgba(255,0,51,0.12)",
  },
];

export default function Portfolio() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="portfolio-matrix"
      className="relative"
      style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      data-ocid="portfolio.section"
    >
      {/* Section label */}
      <div className="px-12 md:px-20 py-16">
        <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-red-pop mb-3">
          — Selected Work
        </p>
        <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] uppercase leading-none text-foreground">
          PORTFOLIO
        </h2>
      </div>

      {/* Split Screen — sticky left, scrollable right */}
      <div
        className="flex flex-col md:flex-row"
        style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
      >
        {/* Left: sticky image stack (60%) */}
        <div
          className="md:w-[60%] md:sticky md:top-0 md:h-screen flex items-center justify-center overflow-hidden bg-card"
          data-ocid="portfolio.image_panel"
        >
          <div className="relative w-full h-full">
            {PROJECTS.map((proj, idx) => (
              <div
                key={proj.id}
                className="absolute inset-0 transition-smooth"
                style={{
                  opacity: activeIdx === idx ? 1 : 0,
                  background: `${proj.color}`,
                  transform: activeIdx === idx ? "scale(1)" : "scale(1.02)",
                }}
              >
                {/* Placeholder image frame */}
                <div
                  className="absolute inset-8 md:inset-12 flex flex-col items-center justify-center"
                  style={{
                    border: "1px solid rgba(255,255,255,0.1)",
                    background: proj.accent,
                  }}
                >
                  <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-4">
                    {proj.index}
                  </span>
                  <span
                    className="font-display text-5xl md:text-7xl uppercase text-foreground opacity-10 text-center px-4"
                    style={{ lineHeight: "0.9" }}
                  >
                    {proj.title}
                  </span>
                  <span className="mt-4 font-mono text-[10px] tracking-widest uppercase text-muted-foreground opacity-60">
                    {proj.category}
                  </span>
                  {/* GSAP Placeholder: image would swap with ScrollTrigger */}
                  {/* <img src={proj.imageUrl} alt={proj.title} className="absolute inset-0 w-full h-full object-cover" /> */}
                </div>

                {/* Corner label */}
                <div className="absolute bottom-6 right-6 flex items-center gap-2">
                  <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-muted-foreground">
                    {proj.year}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-red-pop" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: scrollable text blocks (40%) */}
        <div
          className="md:w-[40%]"
          style={{ borderLeft: "1px solid rgba(255,255,255,0.08)" }}
          data-ocid="portfolio.list"
        >
          {PROJECTS.map((proj, idx) => (
            <div
              key={proj.id}
              className="px-10 py-20 md:py-28 cursor-pointer transition-smooth group"
              style={{
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                background:
                  activeIdx === idx ? "rgba(255,255,255,0.02)" : "transparent",
              }}
              onMouseEnter={() => setActiveIdx(idx)}
              data-ocid={`portfolio.item.${idx + 1}`}
            >
              <div className="flex items-start justify-between mb-6">
                <span
                  className="font-mono text-[10px] tracking-[0.3em] uppercase transition-colors-fast"
                  style={{
                    color:
                      activeIdx === idx ? "#FF0033" : "rgba(255,255,255,0.25)",
                  }}
                >
                  {proj.index}
                </span>
                <span className="font-mono text-[9px] tracking-widest uppercase text-muted-foreground">
                  {proj.year}
                </span>
              </div>

              <h3
                className="font-display text-3xl md:text-4xl uppercase leading-tight mb-2 transition-colors-fast"
                style={{
                  color:
                    activeIdx === idx ? "#FFFFFF" : "rgba(255,255,255,0.55)",
                }}
              >
                {proj.title}
              </h3>

              <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-muted-foreground mb-5">
                {proj.category}
              </p>

              <p
                className="font-body text-sm text-muted-foreground leading-relaxed transition-smooth"
                style={{
                  maxHeight: activeIdx === idx ? "100px" : "0",
                  overflow: "hidden",
                  opacity: activeIdx === idx ? 1 : 0,
                }}
              >
                {proj.description}
              </p>

              {activeIdx === idx && (
                <div className="mt-6 flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-red-pop">
                  <span>VIEW PROJECT</span>
                  <span>→</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Active indicator strip */}
      <div
        className="hidden md:flex absolute right-0 top-0 bottom-0 w-0.5 flex-col"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        {PROJECTS.map((proj) => (
          <div
            key={proj.id}
            className="flex-1 transition-smooth"
            style={{
              background: activeIdx === proj.id - 1 ? "#FF0033" : "transparent",
            }}
          />
        ))}
      </div>
    </section>
  );
}
