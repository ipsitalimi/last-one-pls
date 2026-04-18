import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [activated, setActivated] = useState(false);

  const scrollToServices = () => {
    document
      .getElementById("horizontal-services")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !activated) {
          setActivated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [activated]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden"
      style={{ paddingTop: "15vh" }}
      data-ocid="hero.section"
    >
      {/* Background image — full bleed */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-brutalist.dim_1400x800.jpg"
          alt="Abstract brutalist digital art"
          className="w-full h-full object-cover"
          style={{ opacity: 0.18 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(160deg, rgba(0,0,0,0.93) 50%, rgba(255,0,51,0.04) 100%)",
          }}
        />
      </div>

      {/* Content — centered column */}
      <div
        className="relative z-10 flex flex-col items-center text-center px-6 w-full max-w-5xl"
        style={{
          opacity: activated ? 1 : 0.85,
          transition: "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* 1. Brand label */}
        <p
          className="font-mono text-[10px] sm:text-xs tracking-widest uppercase text-foreground"
          style={{
            opacity: activated ? 1 : 0.6,
            transition: "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
            transitionDelay: "0ms",
            marginBottom: "1.5rem",
          }}
          data-ocid="hero.brand_label"
        >
          LUMINOUS STUDIOS
        </p>

        {/* 2. Secondary label */}
        <p
          className="font-mono text-xs sm:text-sm tracking-[0.25em] uppercase"
          style={{
            color: "#FF0033",
            opacity: activated ? 1 : 0,
            transition: "opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
            transitionDelay: activated ? "300ms" : "0ms",
            marginBottom: "2rem",
          }}
          data-ocid="hero.secondary_label"
        >
          [ DIGITAL ARCHITECTS ]
        </p>

        {/* 3. Main headline */}
        <div
          className="font-display uppercase text-foreground"
          id="hero-title"
          style={{
            fontSize: "clamp(4rem, 14vw, 12rem)",
            lineHeight: 0.9,
            letterSpacing: "-0.01em",
            transform: activated ? "scaleY(1)" : "scaleY(0.92)",
            transformOrigin: "center bottom",
            transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
            transitionDelay: activated ? "450ms" : "0ms",
          }}
          data-ocid="hero.title"
        >
          <div>SHAPING</div>
          <div>INTENTION.</div>
        </div>

        {/* 4. Red accent underline — grows from center */}
        <div
          style={{
            height: "5px",
            width: "100%",
            maxWidth: "clamp(4rem, 14vw, 12rem) * 10",
            background: "#FF0033",
            transform: activated ? "scaleX(1)" : "scaleX(0)",
            transformOrigin: "center center",
            transition: "transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)",
            transitionDelay: activated ? "900ms" : "0ms",
            marginTop: "0.75rem",
            marginBottom: "2.5rem",
          }}
          data-ocid="hero.accent_line"
        />

        {/* 5. Supporting text */}
        <p
          className="font-body text-sm sm:text-base leading-relaxed max-w-[480px] text-foreground"
          style={{
            opacity: activated ? 0.8 : 0,
            transition: "opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
            transitionDelay: activated ? "1100ms" : "0ms",
            marginBottom: "2.5rem",
          }}
          data-ocid="hero.subtext"
        >
          A multidisciplinary studio crafting high-fidelity experiences across
          the digital spectrum.
        </p>

        {/* 6. CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center gap-5 sm:gap-8"
          style={{
            opacity: activated ? 1 : 0,
            transition: "opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
            transitionDelay: activated ? "1300ms" : "0ms",
          }}
          data-ocid="hero.cta_row"
        >
          <button
            onClick={scrollToServices}
            type="button"
            className="glitch-hover font-mono text-xs sm:text-sm tracking-[0.2em] uppercase text-foreground border border-foreground px-7 py-2.5 hover:bg-foreground hover:text-background transition-smooth cursor-pointer"
            data-text="[ VIEW OUR WORK ]"
            data-ocid="hero.primary_button"
          >
            [ VIEW OUR WORK ]
          </button>
          <a
            href="#footer-cta"
            className="font-mono text-xs sm:text-sm tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors-fast border-b border-transparent hover:border-foreground pb-0.5"
            data-ocid="hero.secondary_button"
          >
            START A PROJECT →
          </a>
        </div>
      </div>

      {/* Bottom info strip */}
      <div className="absolute bottom-8 right-8 z-10 hidden md:flex items-center gap-6">
        <div className="flex flex-col items-end gap-0.5">
          <span className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
            Est. 2019
          </span>
          <span
            className="font-mono text-[10px] tracking-widest uppercase"
            style={{ color: "#FF0033" }}
          >
            v4.0
          </span>
        </div>
        <div
          className="w-px h-8"
          style={{ background: "rgba(255,255,255,0.12)" }}
        />
        <div className="flex flex-col items-end gap-0.5">
          <span className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
            Based in
          </span>
          <span className="font-mono text-[10px] tracking-widest uppercase text-foreground">
            NYC / BERLIN
          </span>
        </div>
      </div>
    </section>
  );
}
