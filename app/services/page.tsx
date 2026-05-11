import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Services — TehcHouse",
  description: "Web development, product engineering, booking systems, and e-commerce — built to scale.",
};

const services = [
  {
    id: "01",
    name: "Web Development",
    short: "Websites that convert, not just impress.",
    description:
      "Fast, modern websites built on Next.js and shipped to a global CDN. We care about performance, SEO, and the moment a visitor decides whether to trust you.",
    deliverables: ["Marketing site", "Landing pages", "Blog / content hub", "Web app UI"],
  },
  {
    id: "02",
    name: "Product Engineering",
    short: "Full-stack products, from API to UI.",
    description:
      "We built Photosolve from zero to 3 million users. We know how to architect a system that can grow — and how to keep it simple until it needs to.",
    deliverables: ["Mobile apps (iOS + Android)", "Backend APIs", "Admin dashboards", "Internal tools"],
  },
  {
    id: "03",
    name: "Booking & Management Systems",
    short: "Operational software that actually gets used.",
    description:
      "Scheduling, inventory, client management — built for how your business actually runs, not how a SaaS template assumes it does.",
    deliverables: ["Appointment scheduling", "Inventory management", "CRM / client portals", "Staff dashboards"],
  },
  {
    id: "04",
    name: "E-Commerce",
    short: "Online stores built to sell.",
    description:
      "Integrated with your inventory and payment flow. We build for the full customer journey — from landing to checkout to repeat purchase.",
    deliverables: ["Product catalog", "Checkout + payments", "Inventory sync", "Customer accounts"],
  },
];

const objections = [
  {
    q: "Will you understand my industry?",
    a: "We've shipped products across ed-tech, wellness, retail, and professional services. We ask the right questions, study the right competitors, and build for your users — not a generic use case.",
  },
  {
    q: "Is the price worth it?",
    a: "We don't pad estimates or scope bloat. You get a fixed scope, a fixed price, and a clear timeline. If the project grows, we talk about it before it happens.",
  },
  {
    q: "Can I rely on you long-term?",
    a: "We built Photosolve and maintained it through acquisition. Our clients don't disappear after launch — we stay available for the next phase.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main className="pt-16 flex flex-col items-center px-6 py-20 md:py-32">
        <div className="w-full max-w-[1200px]">
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-6">
            Services
          </p>

          <h1
            className="text-4xl md:text-6xl font-extrabold leading-[1.02] text-white mb-6 max-w-2xl"
            style={{ fontFamily: "var(--font-archivo)" }}
          >
            What we
            <br />
            build.
          </h1>

          <p className="text-muted-foreground text-lg mb-20 max-w-lg">
            From a single landing page to a 3-million-user platform. We work at the scale your business needs right now.
          </p>

          {/* Service list */}
          <div className="grid md:grid-cols-2 gap-px border border-border mb-20">
            {services.map(({ id, name, short, description, deliverables }) => (
              <div key={id} className="border-b border-r border-border p-10">
                <div className="flex items-start gap-4 mb-4">
                  <p
                    className="text-brand-orange font-mono text-sm shrink-0 mt-0.5"
                    style={{ fontFamily: "var(--font-geist-mono)" }}
                  >
                    {id}
                  </p>
                  <div>
                    <p
                      className="text-white font-bold text-lg uppercase tracking-wide mb-1"
                      style={{ fontFamily: "var(--font-archivo)" }}
                    >
                      {name}
                    </p>
                    <p className="text-faint text-sm mb-4">{short}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5">{description}</p>
                    <ul className="space-y-1">
                      {deliverables.map((d) => (
                        <li key={d} className="flex gap-2 text-sm text-faint">
                          <span className="text-brand-orange shrink-0">—</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Objection handling */}
          <div className="mb-20">
            <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-10">
              Common questions
            </p>
            <div className="space-y-0 border-t border-border">
              {objections.map(({ q, a }) => (
                <div key={q} className="border-b border-border py-8">
                  <p className="text-white font-semibold mb-3">{q}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl">{a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="border-t border-border pt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-white font-semibold text-lg mb-1">Ready to start?</p>
              <p className="text-muted-foreground text-sm">30-minute call. No pitch. Let&apos;s see if there&apos;s a fit.</p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 inline-block bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold px-7 py-4 text-[15px] tracking-wide transition-colors duration-150"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
