import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

const services = [
  {
    name: "Web Development",
    description: "Fast, modern websites and web apps built to convert — not just look good.",
  },
  {
    name: "Product Engineering",
    description: "Full-stack digital products, from internal tools to customer-facing platforms.",
  },
  {
    name: "Booking & Management Systems",
    description: "Custom software for operations: scheduling, inventory, client management.",
  },
  {
    name: "E-Commerce",
    description: "Online stores built to sell — integrated with your inventory and payment flow.",
  },
];

export default function HomePage() {
  return (
    <>
      <Nav />

      <main className="pt-16">
        {/* Hero */}
        <section className="max-w-[1200px] mx-auto px-6 md:px-12 py-24 md:py-36">
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-6">
            TehcHouse
          </p>

          <h1
            className="text-5xl md:text-7xl font-extrabold leading-[1.02] text-white mb-8 max-w-3xl"
            style={{ fontFamily: "var(--font-archivo)" }}
          >
            We build digital
            <br />
            products that scale.
          </h1>

          <p className="text-muted-foreground text-xl mb-4 max-w-lg">
            Our last one hit 3 million users and got acquired.
            Now we&apos;re building yours.
          </p>

          <p className="text-faint text-base mb-12 max-w-md">
            Websites, web apps, booking systems, and e-commerce — for established
            businesses that are ready to grow online.
          </p>

          <Link
            href="/contact"
            className="inline-block bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold
                       px-7 py-4 text-[15px] tracking-wide transition-colors duration-150"
          >
            Get in touch
          </Link>
        </section>

        {/* Proof — Photosolve */}
        <section className="border-y border-border">
          <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-16">
            <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
              <div className="shrink-0">
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-2">
                  Featured project
                </p>
                <p
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: "var(--font-archivo)" }}
                >
                  Photosolve
                </p>
                <p className="text-sm text-faint mt-1">Acquired by solvely.ai</p>
              </div>

              <div className="flex flex-wrap gap-8 md:gap-12">
                {[
                  { metric: "3M+", label: "Users worldwide" },
                  { metric: "Acquired", label: "By solvely.ai" },
                  { metric: "Profitable", label: "From day one" },
                ].map(({ metric, label }) => (
                  <div key={label}>
                    <p
                      className="text-3xl font-extrabold text-white"
                      style={{ fontFamily: "var(--font-archivo)" }}
                    >
                      {metric}
                    </p>
                    <p className="text-sm text-faint mt-1">{label}</p>
                  </div>
                ))}
              </div>

              <div className="md:ml-auto">
                <Link
                  href="/work"
                  className="text-sm text-muted-foreground hover:text-white underline underline-offset-4 transition-colors"
                >
                  See the full case study →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="max-w-[1200px] mx-auto px-6 md:px-12 py-24">
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-12">
            Services
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
            {services.map(({ name, description }) => (
              <div key={name}>
                <p
                  className="text-brand-orange text-xs font-mono mb-2"
                  style={{ fontFamily: "var(--font-geist-mono)" }}
                >
                  //
                </p>
                <p
                  className="text-white font-bold text-lg mb-2 uppercase tracking-wide"
                  style={{ fontFamily: "var(--font-archivo)" }}
                >
                  {name}
                </p>
                <p className="text-muted-foreground text-sm">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA strip */}
        <section className="border-t border-border">
          <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <h2
                className="text-3xl md:text-4xl font-extrabold text-white mb-3"
                style={{ fontFamily: "var(--font-archivo)" }}
              >
                Ready to build something?
              </h2>
              <p className="text-muted-foreground">
                30-minute call. No pitch. Let&apos;s see if there&apos;s a fit.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 inline-block bg-brand-orange hover:bg-brand-orange-hover text-white
                         font-semibold px-7 py-4 text-[15px] tracking-wide transition-colors duration-150"
            >
              Book a call
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
