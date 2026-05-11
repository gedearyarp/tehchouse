import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "About — TehcHouse",
  description: "TehcHouse is a digital product studio. We built Photosolve to 3M+ users before it was acquired.",
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="pt-16 flex flex-col items-center px-6 py-20 md:py-32">
        <div className="w-full max-w-[1200px]">
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-6">
            About
          </p>

          <h1
            className="text-4xl md:text-6xl font-extrabold leading-[1.02] text-white mb-6 max-w-2xl"
            style={{ fontFamily: "var(--font-archivo)" }}
          >
            A small team
            <br />
            that ships.
          </h1>

          <p className="text-muted-foreground text-lg mb-20 max-w-lg">
            We built a product to 3 million users and sold it. Now we build products for businesses that want to grow online.
          </p>

          {/* Founder */}
          <div className="border border-border p-10 md:p-16 mb-16">
            <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-8">
              Who we are
            </p>
            <div className="max-w-2xl">
              <p className="text-white font-bold text-xl mb-2" style={{ fontFamily: "var(--font-archivo)" }}>
                Gede — Founder
              </p>
              <p className="text-faint text-sm mb-6">TehcHouse</p>
              <p className="text-muted-foreground text-base leading-relaxed mb-5">
                Built Photosolve from zero to 3 million users worldwide. Profitable from day one. Acquired by solvely.ai.
              </p>
              <p className="text-muted-foreground text-base leading-relaxed mb-5">
                Now building digital products for established businesses — companies that are ready to grow online but don&apos;t want to bet their digital presence on a template or a freelancer.
              </p>
              <p className="text-muted-foreground text-base leading-relaxed">
                We care about shipping. About building things that work. About the moment a business realizes their website is actually making them money.
              </p>
            </div>
          </div>

          {/* How we work */}
          <div className="mb-16">
            <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-10">
              How we work
            </p>
            <div className="grid md:grid-cols-3 gap-px border-t border-border">
              {[
                {
                  title: "Fixed scope, fixed price",
                  body: "No surprises. We scope the project before any code is written. If scope changes, we talk about it first.",
                },
                {
                  title: "We move fast",
                  body: "Most projects launch in 4–8 weeks. We don't sit in planning meetings when we could be building.",
                },
                {
                  title: "We stay available",
                  body: "We built Photosolve and maintained it through acquisition. We don't disappear after launch.",
                },
              ].map(({ title, body }) => (
                <div key={title} className="border-b md:border-r border-border py-10 pr-10">
                  <p className="text-white font-semibold mb-3">{title}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="border-t border-border pt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-muted-foreground">
              Want to work together?
            </p>
            <Link
              href="/contact"
              className="shrink-0 inline-block bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold px-7 py-4 text-[15px] tracking-wide transition-colors duration-150"
            >
              Book a call
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
