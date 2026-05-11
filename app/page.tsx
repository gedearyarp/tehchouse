import Link from "next/link";
import Image from "next/image";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { BrandLogos } from "@/components/brand-logos";

const featured = [
  {
    name: "Photosolve",
    url: "https://photosolve.io",
    tag: "Acquired · 2024",
    metrics: [
      { value: "3M+", label: "Users" },
      { value: "4 wks", label: "To launch" },
    ],
    logo: "/clients/photosolve.png",
    logoW: 901,
    logoH: 154,
  },
  {
    name: "Resumify",
    url: "https://resumify.id",
    tag: "2025",
    metrics: [
      { value: "1,000+", label: "Resumes month 1" },
      { value: "8 wks", label: "To launch" },
    ],
    logo: "/clients/resumify.png",
    logoW: 723,
    logoH: 150,
  },
  {
    name: "Habita",
    url: "https://habita.space",
    tag: "2025",
    metrics: [
      { value: "LA", label: "Real estate market" },
      { value: "12 wks", label: "To launch" },
    ],
    logo: "/clients/habita.png",
    logoW: 478,
    logoH: 135,
  },
];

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
        <section className="relative overflow-hidden">
          {/* Background image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/hero-bg.png"
              alt=""
              fill
              className="object-cover opacity-50"
              priority
            />
          </div>

          {/* Dark scrim so text stays legible over the photo */}
          <div className="absolute inset-0 z-[1] bg-gradient-to-b from-background/85 via-background/75 to-background" />

          <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-12 py-24 md:py-36">
            <p
              className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-6 animate-fade-in-up"
              style={{ animationDelay: "0ms" }}
            >
              TehcHouse
            </p>

            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.02] text-white mb-8 animate-fade-in-up"
              style={{ fontFamily: "var(--font-archivo)", animationDelay: "80ms" }}
            >
              We build digital
              <br />
              products that scale
            </h1>

            <p
              className="text-muted-foreground text-xl mb-4 max-w-md animate-fade-in-up"
              style={{ animationDelay: "160ms" }}
            >
              Our last one hit 3 million users and got acquired.
              Now we&apos;re building yours.
            </p>

            <p
              className="text-faint text-base mb-12 max-w-sm animate-fade-in-up"
              style={{ animationDelay: "220ms" }}
            >
              Websites, web apps, booking systems, and e-commerce — for businesses ready to grow online.
            </p>

            <div
              className="animate-fade-in-up"
              style={{ animationDelay: "300ms" }}
            >
              <Link
                href="/contact"
                className="inline-block bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold
                           px-7 py-4 text-[15px] tracking-wide transition-colors duration-150"
              >
                Book a free call
              </Link>
            </div>
          </div>
        </section>

        {/* Brand logos */}
        <BrandLogos />

        {/* Featured projects */}
        <section className="max-w-[1200px] mx-auto px-6 md:px-12 py-24">
          <div className="flex items-end justify-between mb-12">
            <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint">
              Featured work
            </p>
            <Link
              href="/work"
              className="text-sm text-faint hover:text-white transition-colors"
            >
              View all case studies →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-px border border-border">
            {featured.map(({ name, url, tag, metrics, logo, logoW, logoH }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group border-r border-border p-8 md:p-10 flex flex-col justify-between min-h-[220px] hover:bg-surface transition-colors duration-150"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-5">
                    {tag}
                  </p>
                  <Image
                    src={logo}
                    alt={name}
                    width={logoW}
                    height={logoH}
                    className="h-7 w-auto mb-6"
                  />
                </div>
                <div className="flex gap-8">
                  {metrics.map(({ value, label }) => (
                    <div key={label}>
                      <p
                        className="text-xl font-extrabold text-white"
                        style={{ fontFamily: "var(--font-archivo)" }}
                      >
                        {value}
                      </p>
                      <p className="text-xs text-faint mt-0.5">{label}</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-faint mt-5 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                  Visit site →
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* Services */}
        <section className="border-t border-border">
          <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-24">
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
