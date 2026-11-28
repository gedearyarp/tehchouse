import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Book a Demo | TehcHouse",
  description:
    "Book a 30-minute demo session. We'll look at how your team works today and show you what a system built around it could look like.",
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="flex flex-col items-center px-6 pt-36 pb-24 md:px-12 md:pt-44 md:pb-32">
        <div className="w-full max-w-[1200px]">
          <p className="font-mono text-[12px] tracking-[0.18em] uppercase text-[#B0B0B0] mb-6 animate-fade-in-up">
            [ Get in touch ]
          </p>

          <div className="grid md:grid-cols-[1fr_1.4fr] gap-16 items-start">
            {/* Left column */}
            <div className="animate-fade-in-up" style={{ animationDelay: "80ms" }}>
              <h1
                className="text-[clamp(40px,5vw,64px)] font-medium leading-[1.02] tracking-[-0.04em] text-white mb-6"
              >
                Start with one workflow.
                <br />
                See the results.
              </h1>

              <p className="text-muted-foreground text-lg mb-12 max-w-sm">
                A 30-minute demo session. No pitch. Tell us how your team works today, and we&apos;ll show you what a system built around it could look like.
              </p>

              {/* What happens next */}
              <div className="border-t border-border pt-10">
                <p className="font-mono text-[12px] tracking-[0.18em] uppercase text-[#B0B0B0] mb-8">
                  [ What happens next ]
                </p>
                <ol className="space-y-8">
                  {[
                    {
                      step: "01",
                      title: "You pick a time",
                      body: "Choose any open slot. We confirm within minutes.",
                    },
                    {
                      step: "02",
                      title: "30-minute demo session",
                      body: "We map how your team works today and find the workflow worth fixing first. You ask us anything."
                    },
                    {
                      step: "03",
                      title: "Proposal within 48 hours",
                      body: "A clear scope, timeline and price, usually starting with a 4-week pilot.",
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
                  href="mailto:team@tehchouse.com"
                  className="text-muted-foreground underline underline-offset-4 hover:text-white transition-colors"
                >
                  team@tehchouse.com
                </a>
              </p>
            </div>

            {/* Right column: Calendly */}
            <div
              className="border border-border overflow-hidden animate-fade-in-up"
              style={{ animationDelay: "160ms" }}
            >
              <iframe
                src="https://calendly.com/gedearyarp"
                width="100%"
                height="680"
                frameBorder="0"
                title="Book a demo session with TehcHouse"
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
