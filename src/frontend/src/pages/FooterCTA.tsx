import { type FormEvent, useState } from "react";

export default function FooterCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer
      id="footer-cta"
      className="relative overflow-hidden"
      style={{ background: "#FF0033" }}
      data-ocid="footer.section"
    >
      {/* Decorative large text */}
      <div
        className="absolute right-0 bottom-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-display text-[20vw] leading-none uppercase"
          style={{ color: "rgba(0,0,0,0.08)" }}
        >
          BUILD
        </span>
      </div>

      {/* Top border */}
      <div className="w-full h-0.5 bg-black opacity-20" />

      <div className="relative z-10 px-12 md:px-20 pt-20 pb-28">
        {/* Eyebrow */}
        <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-black opacity-60 mb-8">
          — Start a Conversation
        </p>

        {/* Headline */}
        <h2
          className="font-display text-[clamp(2.8rem,7vw,7rem)] uppercase leading-[0.9] text-black mb-14"
          style={{ maxWidth: "18ch" }}
          data-ocid="footer.title"
        >
          LET'S BUILD
          <br />
          THE VISION.
        </h2>

        {/* Email form */}
        {submitted ? (
          <div
            className="flex items-center gap-4 py-4 border-b-2 border-black border-opacity-30 max-w-lg"
            data-ocid="footer.success_state"
          >
            <span className="font-mono text-sm tracking-widest uppercase text-black">
              ✓ &nbsp;WE'LL BE IN TOUCH.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-stretch sm:items-end gap-0 max-w-lg"
            data-ocid="footer.contact_form"
          >
            <div className="flex-1 flex flex-col gap-2">
              <label
                htmlFor="footer-email"
                className="font-mono text-[10px] tracking-[0.3em] uppercase text-black opacity-60"
              >
                Your Email
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@studio.com"
                className="w-full bg-transparent border-0 border-b-2 border-black border-opacity-40 px-0 py-3 font-body text-base text-black placeholder-black placeholder-opacity-30 focus:outline-none focus:border-opacity-100 transition-smooth"
                data-ocid="footer.email_input"
              />
            </div>
            <button
              type="submit"
              className="glitch-hover sm:ml-4 font-mono text-xs tracking-[0.2em] uppercase border-2 border-black px-6 py-3 text-black bg-transparent hover:bg-black hover:text-red-pop transition-smooth mt-4 sm:mt-0"
              data-text="[ START A CONVERSATION ]"
              data-ocid="footer.submit_button"
            >
              [ START A CONVERSATION ]
            </button>
          </form>
        )}

        {/* Footer bottom row */}
        <div
          className="mt-20 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          style={{ borderTop: "1px solid rgba(0,0,0,0.15)" }}
        >
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-black opacity-50">
            © {currentYear}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-100 transition-colors-fast"
            >
              caffeine.ai
            </a>
          </span>

          <div className="flex items-center gap-8">
            {["Twitter", "LinkedIn", "Dribbble"].map((social) => (
              <a
                key={social}
                href="/#"
                className="font-mono text-[10px] tracking-[0.3em] uppercase text-black opacity-50 hover:opacity-100 transition-colors-fast"
                data-ocid={`footer.${social.toLowerCase()}_link`}
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
