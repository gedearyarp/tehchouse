import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "About — TehcHouse",
  description: "TehcHouse is a digital product studio. We built Photosolve to 3M+ users before it was acquired.",
};

const workedAt = [
  { name: "Google",    src: "/companies/google.png",    w: 1532, h: 504, cls: "h-6"  },
  { name: "Amazon",    src: "/companies/amazon.png",    w: 1133, h: 343, cls: "h-5"  },
  { name: "Meta",      src: "/companies/meta.png",      w: 1218, h: 250, cls: "h-5"  },
  { name: "Speechify", src: "/companies/speechify.png", w: 1926, h: 326, cls: "h-5"  },
  { name: "Grab",      src: "/companies/grab.png",      w: 783,  h: 278, cls: "h-5"  },
  { name: "Gojek",     src: "/companies/gojek.png",     w: 989,  h: 283, cls: "h-5"  },
  { name: "Xendit",    src: "/companies/xendit.png",    w: 1000, h: 431, cls: "h-8"  },
];

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="pt-16 flex flex-col items-center px-6 py-20 md:py-32">
        <div className="w-full max-w-[1200px]">
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-6 animate-fade-in-up">
            About
          </p>

          <h1
            className="text-4xl md:text-6xl font-extrabold leading-[1.02] text-white mb-6 max-w-2xl animate-fade-in-up"
            style={{ fontFamily: "var(--font-archivo)", animationDelay: "80ms" }}
          >
            A small team
            <br />
            that ships
          </h1>

          <p
            className="text-muted-foreground text-lg mb-20 max-w-lg animate-fade-in-up"
            style={{ animationDelay: "160ms" }}
          >
            We built a product to 3 million users and sold it. Now we build products for businesses that want to grow online.
          </p>

          {/* Founder */}
          <div className="border border-border mb-16">
            <div className="p-10 md:p-16 border-b border-border">
              <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-8">
                Who we are
              </p>
            </div>

            <div className="grid md:grid-cols-[1fr_380px]">
              {/* Left — bio */}
              <div className="p-10 md:p-16 md:border-r border-border border-b md:border-b-0">
                <p className="text-white font-bold text-xl mb-1" style={{ fontFamily: "var(--font-archivo)" }}>
                  Gede Arya — Founder
                </p>
                <a
                  href="https://linkedin.com/in/gedearyarp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-faint hover:text-brand-orange transition-colors mb-8 inline-block"
                >
                  linkedin.com/in/gedearyarp ↗
                </a>
                <p className="text-muted-foreground text-base leading-relaxed mb-5">
                  Built Photosolve from zero — no funding, no team, no blueprint. Hit 3 million users worldwide. Profitable from day one. Acquired by solvely.ai.
                </p>
                <p className="text-muted-foreground text-base leading-relaxed mb-5">
                  Now building digital products for established businesses — companies that are ready to grow online but don&apos;t want to bet their digital presence on a template or a freelancer.
                </p>
                <p className="text-muted-foreground text-base leading-relaxed">
                  We care about outcomes. About the moment a business realizes their website is making them money. About shipping something you can be proud of.
                </p>
              </div>

              {/* Right — photo + logos */}
              <div className="flex flex-col">
                {/* Photo */}
                <div className="relative w-full aspect-square overflow-hidden">
                  <Image
                    src="/gede.jpg"
                    alt="Gede Arya — Founder, TehcHouse"
                    fill
                    className="object-cover grayscale"
                    sizes="(max-width: 768px) 100vw, 380px"
                  />
                </div>

                {/* Team has worked at */}
                <div className="p-8 border-t border-border">
                  <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-5">
                    Team has worked at
                  </p>
                  <div className="flex flex-wrap gap-6 items-center">
                    {workedAt.map(({ name, src, w, h, cls }) => (
                      <div key={name} className="opacity-40 hover:opacity-70 transition-opacity">
                        <Image
                          src={src}
                          alt={name}
                          width={w}
                          height={h}
                          className={`${cls} w-auto`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* How we work */}
          <div className="mb-16">
            <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-10">
              How we work
            </p>
            <div className="grid md:grid-cols-3 gap-px border border-border">
              {[
                {
                  title: "Fixed scope, fixed price",
                  body: "No surprises. We scope the project before any code is written. If scope changes, we talk about it first.",
                },
                {
                  title: "We move fast",
                  body: "Most projects launch in 4–12 weeks. We don't sit in planning meetings when we could be building.",
                },
                {
                  title: "We stay available",
                  body: "We built Photosolve and maintained it through acquisition. We don't disappear after launch.",
                },
              ].map(({ title, body }) => (
                <div key={title} className="p-10 border-r border-b border-border last:border-r-0">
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
