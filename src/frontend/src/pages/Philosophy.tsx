const TENETS = [
  { label: "01", text: "Style is a variable — never a constraint." },
  { label: "02", text: "Every project is a unique ecosystem." },
  { label: "03", text: "Technical mastery enables creative freedom." },
];

export default function Philosophy() {
  return (
    <section
      id="philosophy-section"
      className="relative py-32 md:py-44 overflow-hidden"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(255,255,255,0.01)",
      }}
      data-ocid="philosophy.section"
    >
      {/* Large background numeral */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none"
        aria-hidden="true"
      >
        <span
          className="font-display text-[30vw] leading-none uppercase"
          style={{ color: "rgba(255,255,255,0.015)" }}
        >
          ADAPT
        </span>
      </div>

      {/* Left red strip */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-pop" />

      <div className="px-12 md:px-20 relative z-10">
        {/* Eyebrow */}
        <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-red-pop mb-10">
          — Philosophy
        </p>

        {/* Headline */}
        <h2
          className="font-display text-[clamp(3rem,8vw,8rem)] uppercase leading-[0.9] text-foreground mb-12"
          style={{ maxWidth: "16ch" }}
          data-ocid="philosophy.title"
        >
          RADICAL
          <br />
          ADAPT
          <span className="text-red-pop">ABILITY.</span>
        </h2>

        {/* Body */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <p
            className="font-body text-base md:text-lg text-muted-foreground leading-relaxed"
            style={{ maxWidth: "52ch" }}
            data-ocid="philosophy.body"
          >
            Style is a variable. We approach every project as a unique
            ecosystem, translating distinct visions into immersive digital
            environments. From serene to technical to designer, our work is a
            reflection of the brand's intent — executed with technical mastery.
          </p>

          {/* Tenets */}
          <div className="flex flex-col gap-0" data-ocid="philosophy.tenets">
            {TENETS.map((tenet, idx) => (
              <div
                key={tenet.label}
                className="flex items-start gap-6 py-6 group"
                style={{
                  borderBottom:
                    idx < TENETS.length - 1
                      ? "1px solid rgba(255,255,255,0.07)"
                      : "none",
                }}
                data-ocid={`philosophy.tenet.${idx + 1}`}
              >
                <span
                  className="font-mono text-[10px] tracking-widest uppercase mt-1 shrink-0"
                  style={{ color: "#FF0033" }}
                >
                  {tenet.label}
                </span>
                <p className="font-body text-sm md:text-base text-muted-foreground group-hover:text-foreground transition-colors-fast leading-relaxed">
                  {tenet.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stat row */}
        <div
          className="mt-20 pt-10 grid grid-cols-2 md:grid-cols-4 gap-px"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          {[
            { value: "80+", label: "Projects Shipped" },
            { value: "6yr", label: "In the Industry" },
            { value: "100%", label: "Client Retention" },
            { value: "3×", label: "Avg. Engagement Lift" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="py-8 px-6 flex flex-col gap-2"
              style={{
                borderRight:
                  i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none",
              }}
              data-ocid={`philosophy.stat.${i + 1}`}
            >
              <span className="font-display text-4xl md:text-5xl text-foreground">
                {stat.value}
              </span>
              <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
