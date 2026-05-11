import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Work — TehcHouse",
  description: "See what we've built: Photosolve, acquired by solvely.ai with 3M+ users worldwide.",
};

export default function WorkPage() {
  return (
    <>
      <Nav />
      <main className="pt-16 flex flex-col items-center px-6 py-20 md:py-32">
        <div className="w-full max-w-[1200px]">
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-6">
            Work
          </p>

          <h1
            className="text-4xl md:text-6xl font-extrabold leading-[1.02] text-white mb-6 max-w-2xl"
            style={{ fontFamily: "var(--font-archivo)" }}
          >
            Products we&apos;ve
            <br />
            shipped.
          </h1>

          <p className="text-muted-foreground text-lg mb-20 max-w-lg">
            One acquisition and counting. Here&apos;s the work.
          </p>

          {/* Photosolve case study */}
          <article className="border border-border p-10 md:p-16 mb-12">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-12">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-3">
                  Case study
                </p>
                <h2
                  className="text-3xl md:text-4xl font-extrabold text-white mb-2"
                  style={{ fontFamily: "var(--font-archivo)" }}
                >
                  Photosolve
                </h2>
                <p className="text-sm text-faint">Acquired by solvely.ai</p>
              </div>

              <div className="flex flex-wrap gap-10 md:gap-16 shrink-0">
                {[
                  { metric: "3M+", label: "Users worldwide" },
                  { metric: "Acquired", label: "By solvely.ai" },
                  { metric: "Profitable", label: "From day one" },
                ].map(({ metric, label }) => (
                  <div key={label}>
                    <p
                      className="text-2xl font-extrabold text-white"
                      style={{ fontFamily: "var(--font-archivo)" }}
                    >
                      {metric}
                    </p>
                    <p className="text-sm text-faint mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-10">
              <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-6">
                What it is
              </p>
              <p className="text-muted-foreground text-base leading-relaxed max-w-2xl mb-6">
                Photosolve is a mobile app that helps students solve math problems by photographing them.
                Built from zero, scaled to 3 million users worldwide, and acquired by solvely.ai.
              </p>
              <p className="text-muted-foreground text-base leading-relaxed max-w-2xl">
                Profitable from launch. No VC funding. No growth hacks. Just a good product distributed to the right people.
              </p>
            </div>

            <div className="border-t border-border pt-10 mt-10 grid md:grid-cols-3 gap-10">
              {[
                {
                  label: "What we built",
                  body: "Mobile app (iOS + Android), backend API, content pipeline, admin dashboard.",
                },
                {
                  label: "Scale achieved",
                  body: "3 million+ registered users across multiple countries, with daily active usage.",
                },
                {
                  label: "Outcome",
                  body: "Acquired by solvely.ai. The product continues to serve millions of students.",
                },
              ].map(({ label, body }) => (
                <div key={label}>
                  <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-3">
                    {label}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </article>

          <div className="border-t border-border pt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-muted-foreground">
              Want us to build something like this for you?
            </p>
            <Link
              href="/contact"
              className="shrink-0 inline-block bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold px-7 py-4 text-[15px] tracking-wide transition-colors duration-150"
            >
              Talk to us about your project
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
