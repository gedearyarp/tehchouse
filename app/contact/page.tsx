import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Book a Call — TehcHouse",
  description:
    "Schedule a 30-minute discovery call. We'll talk about your project, timeline, and budget — no pitch, no pressure.",
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="pt-16 flex flex-col items-center px-6 py-20 md:py-32">
        <div className="w-full max-w-[1200px]">
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-6 animate-fade-in-up">
            Get in touch
          </p>

          <div className="grid md:grid-cols-[1fr_1.4fr] gap-16 items-start">
            {/* Left column */}
            <div className="animate-fade-in-up" style={{ animationDelay: "80ms" }}>
              <h1
                className="text-4xl md:text-5xl font-extrabold leading-[1.05] text-white mb-6"
                style={{ fontFamily: "var(--font-archivo)" }}
              >
                Let&apos;s talk about
                <br />
                your project
              </h1>

              <p className="text-muted-foreground text-lg mb-12 max-w-sm">
                30 minutes. No pitch. We&apos;ll ask about your project, timeline, and budget — you ask us anything.
              </p>

              {/* What happens next */}
              <div className="border-t border-border pt-10">
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-8">
                  What happens next
                </p>
                <ol className="space-y-8">
                  {[
                    {
                      step: "01",
                      title: "You pick a time",
                      body: "Choose any open slot — we confirm within minutes.",
                    },
                    {
                      step: "02",
                      title: "30-minute discovery call",
                      body: "We ask about your project, timeline, and budget. You ask us anything about how we work.",
                    },
                    {
                      step: "03",
                      title: "Proposal within 48 hours",
                      body: "A clear scope, timeline, and price — no vague estimates.",
                    },
                  ].map(({ step, title, body }) => (
                    <li key={step} className="flex gap-6">
                      <span
                        className="text-brand-orange font-mono text-sm pt-0.5 shrink-0"
                        style={{ fontFamily: "var(--font-geist-mono)" }}
                      >
                        {step}
                      </span>
                      <div>
                        <p className="text-white font-semibold mb-1">{title}</p>
                        <p className="text-muted-foreground text-sm leading-relaxed">{body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="mt-12 text-sm text-faint">
                Prefer email?{" "}
                <a
                  href="mailto:work@tehchouse.com"
                  className="text-muted-foreground underline underline-offset-4 hover:text-white transition-colors"
                >
                  work@tehchouse.com
                </a>
              </p>
            </div>

            {/* Right column — Calendly */}
            <div
              className="border border-border overflow-hidden animate-fade-in-up"
              style={{ animationDelay: "160ms" }}
            >
              <iframe
                src="https://calendly.com/gedearyarp"
                width="100%"
                height="680"
                frameBorder="0"
                title="Book a discovery call with TehcHouse"
                className="block"
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
