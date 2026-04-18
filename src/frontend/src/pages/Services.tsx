const SERVICE_CARDS = [
  {
    number: "01",
    title: "THE INTERFACE",
    subtitle: "User Experience Design",
    description:
      "Intuitive layouts that bridge the gap between human intention and digital interaction. We craft interfaces that feel inevitable.",
    tags: ["UI / UX", "Design Systems", "Prototyping"],
  },
  {
    number: "02",
    title: "THE ARCHITECTURE",
    subtitle: "Engineering & Systems",
    description:
      "Clean, sophisticated logic engineered to perform under the weight of any ambition. Scalable systems built to last.",
    tags: ["Full-Stack", "Performance", "Infrastructure"],
  },
  {
    number: "03",
    title: "THE MOTION",
    subtitle: "Animation & Interaction",
    description:
      "Fluid transitions and interactive states that bring a sense of life to the static screen. Movement with purpose.",
    tags: ["Animation", "Micro-interactions", "3D"],
  },
];

export default function Services() {
  return (
    <section
      id="horizontal-services"
      className="relative py-32 bg-background"
      style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      data-ocid="services.section"
    >
      {/* Section label */}
      <div className="px-12 md:px-20 mb-16 flex items-end justify-between">
        <div>
          <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-red-pop mb-3">
            — Services
          </p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] uppercase leading-none text-foreground">
            WHAT WE BUILD
          </h2>
        </div>
        <p className="hidden md:block font-mono text-xs text-muted-foreground max-w-xs text-right leading-relaxed">
          Three disciplines. One seamless output.
        </p>
      </div>

      {/* Cards grid */}
      {/* GSAP Placeholder: on large screens this would become a pinned horizontal scroll track */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-px"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
        data-ocid="services.list"
      >
        {SERVICE_CARDS.map((card, idx) => (
          <div
            key={card.number}
            className="relative group bg-background hover:bg-card transition-smooth p-10 md:p-12 flex flex-col gap-6 accent-line"
            style={{
              borderRight:
                idx < 2 ? "1px solid rgba(255,255,255,0.08)" : "none",
            }}
            data-ocid={`services.item.${idx + 1}`}
          >
            <span
              className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground"
              style={{ color: "rgba(255,0,51,0.6)" }}
            >
              {card.number} /
            </span>

            <div>
              <h3 className="font-display text-3xl md:text-4xl uppercase text-foreground leading-tight mb-1">
                {card.title}
              </h3>
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
                {card.subtitle}
              </p>
            </div>

            <p className="font-body text-sm text-muted-foreground leading-relaxed flex-1">
              {card.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-auto">
              {card.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[9px] tracking-[0.25em] uppercase px-2 py-1"
                  style={{
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "rgba(255,255,255,0.45)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Hover reveal line */}
            <div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-pop transition-smooth"
              style={{ transform: "scaleX(0)", transformOrigin: "left" }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
