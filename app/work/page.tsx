import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Work — TehcHouse",
  description: "See what we've built: Photosolve (acquired), Resumify, and Habita — AI-powered products used by millions.",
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
            shipped
          </h1>

          <p className="text-muted-foreground text-lg mb-20 max-w-lg">
            One acquisition and counting. Here&apos;s the work.
          </p>

          {/* Photosolve case study */}
          <article className="border border-border mb-16">

            {/* Header */}
            <div className="p-10 md:p-16 border-b border-border">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-3">
                    Case study · 2024
                  </p>
                  <Image
                    src="/clients/photosolve.png"
                    alt="Photosolve"
                    width={901}
                    height={154}
                    className="h-8 w-auto mb-3"
                  />
                  <div className="flex items-center gap-4">
                    <p className="text-sm text-faint">Acquired by solvely.ai</p>
                    <a
                      href="https://photosolve.io"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-brand-orange hover:text-brand-orange-hover transition-colors"
                    >
                      Visit site ↗
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-10 md:gap-16 shrink-0">
                  {[
                    { metric: "3M+", label: "Users worldwide" },
                    { metric: "4 weeks", label: "Concept to launch" },
                    { metric: "Acquired", label: "By solvely.ai" },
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
            </div>

            {/* What it is */}
            <div className="p-10 md:p-16 border-b border-border">
              <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-6">
                What it is
              </p>
              <p className="text-muted-foreground text-base leading-relaxed max-w-2xl mb-4">
                Photosolve is an AI-powered web app used by more than 3 million people to get accurate and reliable answers from multiple AI models. Students photograph or type a question — the app returns answers from Fast AI and Ultimate AI modes side by side.
              </p>
              <p className="text-muted-foreground text-base leading-relaxed max-w-2xl">
                Built end-to-end by TehcHouse: from brand identity and illustrations to mobile app, web app, and AI integration. Profitable from day one. No VC funding.
              </p>
            </div>

            {/* Project details grid */}
            <div className="grid md:grid-cols-3 border-b border-border">
              <div className="p-10 md:p-12 md:border-r border-border border-b md:border-b-0">
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-5">
                  // Project scope
                </p>
                <ul className="space-y-2">
                  {["Mobile App", "Web App", "Brand & Identity", "Illustrations", "Landing Page"].map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                      <span className="text-brand-orange shrink-0">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-10 md:p-12 md:border-r border-border border-b md:border-b-0">
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-5">
                  // Timeline
                </p>
                <p className="text-3xl font-extrabold text-white mb-2" style={{ fontFamily: "var(--font-archivo)" }}>
                  4 weeks
                </p>
                <p className="text-sm text-faint leading-relaxed">
                  From concept and design to AI integration and production-ready launch.
                </p>
              </div>

              <div className="p-10 md:p-12">
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-5">
                  // Tech stack
                </p>
                <ul className="space-y-2">
                  {["TypeScript", "Supabase", "OpenAI API", "Digital Ocean"].map((tech) => (
                    <li key={tech} className="flex gap-2 text-sm text-muted-foreground">
                      <span
                        className="text-brand-orange font-mono text-xs shrink-0 mt-0.5"
                        style={{ fontFamily: "var(--font-geist-mono)" }}
                      >
                        //
                      </span>
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Testimonial */}
            <div className="p-10 md:p-16">
              <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-8">
                Client
              </p>
              <blockquote className="border-l-2 border-brand-orange pl-6 mb-6">
                <p className="text-white text-xl md:text-2xl font-semibold leading-snug mb-4">
                  &ldquo;Super helpful team and great results! Totally recommend working with them.&rdquo;
                </p>
                <footer className="text-sm text-faint">
                  Ghani Rasyid — CEO, Photosolve
                </footer>
              </blockquote>
            </div>
          </article>

          {/* Resumify case study */}
          <article className="border border-border mb-16">

            {/* Header */}
            <div className="p-10 md:p-16 border-b border-border">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-3">
                    Case study · 2025
                  </p>
                  <Image
                    src="/clients/resumify.png"
                    alt="Resumify"
                    width={723}
                    height={150}
                    className="h-8 w-auto mb-3"
                  />
                  <a
                    href="https://resumify.id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-brand-orange hover:text-brand-orange-hover transition-colors"
                  >
                    Visit site ↗
                  </a>
                </div>

                <div className="flex flex-wrap gap-10 md:gap-16 shrink-0">
                  {[
                    { metric: "1,000+", label: "Resumes in month one" },
                    { metric: "8 weeks", label: "Concept to launch" },
                    { metric: "AI-powered", label: "Resume tailoring" },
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
            </div>

            {/* What it is */}
            <div className="p-10 md:p-16 border-b border-border">
              <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-6">
                What it is
              </p>
              <p className="text-muted-foreground text-base leading-relaxed max-w-2xl mb-4">
                Resumify is an AI-powered resume builder that generated over 1,000 resumes in its first month. Job seekers paste any job description and Resumify tailors their resume for it — surfacing the right keywords, suggesting edits, and generating interview questions tuned to their experience.
              </p>
              <p className="text-muted-foreground text-base leading-relaxed max-w-2xl">
                Built end-to-end by TehcHouse: product design, AI integration, backend architecture, and production deployment — all in 8 weeks.
              </p>
            </div>

            {/* Project details grid */}
            <div className="grid md:grid-cols-3 border-b border-border">
              <div className="p-10 md:p-12 md:border-r border-border border-b md:border-b-0">
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-5">
                  // Project scope
                </p>
                <ul className="space-y-2">
                  {["Product Design", "AI Integration", "Backend & API Architecture", "Deployment & Launch Support"].map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                      <span className="text-brand-orange shrink-0">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-10 md:p-12 md:border-r border-border border-b md:border-b-0">
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-5">
                  // Timeline
                </p>
                <p className="text-3xl font-extrabold text-white mb-2" style={{ fontFamily: "var(--font-archivo)" }}>
                  8 weeks
                </p>
                <p className="text-sm text-faint leading-relaxed">
                  From concept and design to AI integration and production-ready launch.
                </p>
              </div>

              <div className="p-10 md:p-12">
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-5">
                  // Tech stack
                </p>
                <ul className="space-y-2">
                  {["TypeScript", "Supabase", "OpenRouter", "Vercel"].map((tech) => (
                    <li key={tech} className="flex gap-2 text-sm text-muted-foreground">
                      <span
                        className="text-brand-orange font-mono text-xs shrink-0 mt-0.5"
                        style={{ fontFamily: "var(--font-geist-mono)" }}
                      >
                        //
                      </span>
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Testimonial */}
            <div className="p-10 md:p-16">
              <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-8">
                Client
              </p>
              <blockquote className="border-l-2 border-brand-orange pl-6 mb-6">
                <p className="text-white text-xl md:text-2xl font-semibold leading-snug mb-4">
                  &ldquo;Tehc House brought our vision to life with incredible speed and precision. Their team truly understands how to build products that scale.&rdquo;
                </p>
                <footer className="text-sm text-faint">
                  Resumify Team
                </footer>
              </blockquote>
            </div>
          </article>

          {/* Habita case study */}
          <article className="border border-border mb-16">

            {/* Header */}
            <div className="p-10 md:p-16 border-b border-border">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-3">
                    Case study · 2025
                  </p>
                  <Image
                    src="/clients/habita.png"
                    alt="Habita"
                    width={478}
                    height={135}
                    className="h-8 w-auto mb-3"
                  />
                  <a
                    href="https://habita.space"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-brand-orange hover:text-brand-orange-hover transition-colors"
                  >
                    Visit site ↗
                  </a>
                </div>

                <div className="flex flex-wrap gap-10 md:gap-16 shrink-0">
                  {[
                    { metric: "12 weeks", label: "Concept to launch" },
                    { metric: "LA-focused", label: "Real estate market" },
                    { metric: "AI-native", label: "Property discovery" },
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
            </div>

            {/* What it is */}
            <div className="p-10 md:p-16 border-b border-border">
              <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-6">
                What it is
              </p>
              <p className="text-muted-foreground text-base leading-relaxed max-w-2xl mb-4">
                Habita is an AI-powered real estate discovery platform built for the Los Angeles rental market. Users find verified listings through a clean map-driven interface, and Hailey — the built-in AI assistant — answers questions about neighborhoods, amenities, and fit in plain conversation.
              </p>
              <p className="text-muted-foreground text-base leading-relaxed max-w-2xl">
                TehcHouse built the full stack: a real-time data scraping pipeline, Supabase backend, Cloudflare Workers for edge delivery, and a modern Next.js frontend with Mixpanel analytics — production-ready in 12 weeks.
              </p>
            </div>

            {/* Project details grid */}
            <div className="grid md:grid-cols-3 border-b border-border">
              <div className="p-10 md:p-12 md:border-r border-border border-b md:border-b-0">
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-5">
                  // Project scope
                </p>
                <ul className="space-y-2">
                  {["Property Listing Engine", "Data Scraping Pipeline", "Supabase Backend", "Modern Frontend"].map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                      <span className="text-brand-orange shrink-0">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-10 md:p-12 md:border-r border-border border-b md:border-b-0">
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-5">
                  // Timeline
                </p>
                <p className="text-3xl font-extrabold text-white mb-2" style={{ fontFamily: "var(--font-archivo)" }}>
                  12 weeks
                </p>
                <p className="text-sm text-faint leading-relaxed">
                  From concept and design to AI integration and production-ready launch.
                </p>
              </div>

              <div className="p-10 md:p-12">
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-5">
                  // Tech stack
                </p>
                <ul className="space-y-2">
                  {["Next.js", "Supabase", "Cloudflare Workers", "Tailwind CSS", "Mixpanel"].map((tech) => (
                    <li key={tech} className="flex gap-2 text-sm text-muted-foreground">
                      <span
                        className="text-brand-orange font-mono text-xs shrink-0 mt-0.5"
                        style={{ fontFamily: "var(--font-geist-mono)" }}
                      >
                        //
                      </span>
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Testimonial */}
            <div className="p-10 md:p-16">
              <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-8">
                Client
              </p>
              <blockquote className="border-l-2 border-brand-orange pl-6 mb-6">
                <p className="text-white text-xl md:text-2xl font-semibold leading-snug mb-4">
                  &ldquo;Tehc House built Habita Space exactly how we envisioned it — fast, scalable, and beautifully executed.&rdquo;
                </p>
                <footer className="text-sm text-faint">
                  Habita Space Team
                </footer>
              </blockquote>
            </div>
          </article>

          {/* CTA */}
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
