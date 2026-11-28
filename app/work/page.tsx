import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { label, pageTitle, primaryCta } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Work | TehcHouse",
  description:
    "Systems and products we've shipped: an operational control system for a security services company, PhotoSolve (acquired), Tubbu, Beyond Running, Habita Space and Resumify.",
};

type CaseStudy = {
  name: string;
  logo?: { src: string; w: number; h: number };
  tag: string;
  subtitle: string;
  url?: string;
  metrics: { value: string; label: string }[];
  about: string[];
  scope: string[];
  timeline?: { value: string; note: string };
  stack?: string[];
  quote?: { text: string; author: string };
};

const caseStudies: CaseStudy[] = [
  {
    name: "A security services company in Jakarta",
    tag: "Featured client · 2026",
    subtitle: "Executive management and operational control system",
    metrics: [
      { value: "Real-time", label: "Field visibility" },
      { value: "1 dashboard", label: "Replaces reports over chat" },
      { value: "Daily", label: "Used across the field team" },
    ],
    about: [
      "An executive management and operational control system for a security services company in Jakarta, used daily across the field team.",
      "Attendance used to live on paper and reports arrived over chat, so leadership waited days to see what was happening. Now check-ins are digital and verified, and management sees operations live on one dashboard.",
    ],
    scope: ["Executive dashboard", "Digital, verified check-ins", "Operational reporting", "Team rollout & training"],
    timeline: { value: "In the field", note: "Built around the client's process and rolled out step by step." },
  },
  {
    name: "PhotoSolve",
    logo: { src: "/clients/photosolve.png", w: 901, h: 154 },
    tag: "Case study · 2025",
    subtitle: "Acquired by solvely.ai",
    url: "https://photosolve.io",
    metrics: [
      { value: "3M+", label: "Users worldwide" },
      { value: "4 weeks", label: "Concept to launch" },
      { value: "Acquired", label: "By solvely.ai" },
    ],
    about: [
      "PhotoSolve is an AI-powered app used by more than 3 million people to get accurate answers from multiple AI models. Students photograph or type a question and get answers from Fast AI and Ultimate AI modes side by side. It reached the Top 10 on the App Store.",
      "Built end to end by TehcHouse, from brand identity and illustrations to mobile app, web app and AI integration. Profitable from day one, with no VC funding.",
    ],
    scope: ["Mobile App", "Web App", "Brand & Identity", "Illustrations", "Landing Page"],
    timeline: { value: "4 weeks", note: "From concept and design to AI integration and production-ready launch." },
    stack: ["TypeScript", "Supabase", "OpenAI API", "Digital Ocean"],
    quote: {
      text: "Super helpful team and great results! Totally recommend working with them.",
      author: "Ghani Rasyid, CEO, PhotoSolve",
    },
  },
  {
    name: "Tubbu",
    tag: "Case study",
    subtitle: "Booking platform for a wellness studio",
    url: "https://tubbuwellness.com",
    metrics: [
      { value: "Rp100M+", label: "Monthly revenue" },
      { value: "10 weeks", label: "Concept to launch" },
      { value: "Yogyakarta", label: "Yoga & recovery studio" },
    ],
    about: [
      "Tubbu is a yoga and recovery studio in Yogyakarta. TehcHouse built its booking platform, so members can browse classes, buy credit packs and pay online in one place.",
    ],
    scope: ["Class booking", "Credit packs", "Online payments"],
    timeline: { value: "10 weeks", note: "From concept to a live booking platform taking payments." },
  },
  {
    name: "Beyond Running",
    tag: "Case study",
    subtitle: "E-commerce for an Indonesian running brand",
    url: "https://beyond-running.com",
    metrics: [
      { value: "+40%", label: "Purchase rate" },
      { value: "10 weeks", label: "Concept to launch" },
      { value: "E-commerce", label: "Apparel & community" },
    ],
    about: [
      "Beyond Running is an Indonesian running apparel brand. TehcHouse built its online store and community hub: product collections, community programs and editorial, in one place.",
    ],
    scope: ["Online store", "Community programs", "Editorial"],
    timeline: { value: "10 weeks", note: "From concept to a live store." },
  },
  {
    name: "Habita Space",
    logo: { src: "/clients/habita.png", w: 478, h: 135 },
    tag: "Case study · 2025",
    subtitle: "AI-native property discovery",
    url: "https://habita.space",
    metrics: [
      { value: "12 weeks", label: "Concept to launch" },
      { value: "LA-focused", label: "Real estate market" },
      { value: "AI-native", label: "Property discovery" },
    ],
    about: [
      "Habita is an AI-powered real estate discovery platform built for the Los Angeles rental market. Users find verified listings through a clean map-driven interface, and Hailey, the built-in AI assistant, answers questions about neighborhoods, amenities and fit in plain conversation.",
      "TehcHouse built the full stack: a real-time data scraping pipeline, Supabase backend, Cloudflare Workers for edge delivery, and a modern Next.js frontend with Mixpanel analytics, production-ready in 12 weeks.",
    ],
    scope: ["Property Listing Engine", "Data Scraping Pipeline", "Supabase Backend", "Modern Frontend"],
    timeline: { value: "12 weeks", note: "From concept and design to AI integration and production-ready launch." },
    stack: ["Next.js", "Supabase", "Cloudflare Workers", "Tailwind CSS", "Mixpanel"],
    quote: {
      text: "Tehc House built Habita Space exactly how we envisioned it. Fast, scalable, and beautifully executed.",
      author: "Habita Space Team",
    },
  },
  {
    name: "Resumify",
    logo: { src: "/clients/resumify.png", w: 723, h: 150 },
    tag: "Case study · 2025",
    subtitle: "AI resume tailoring",
    url: "https://resumify.id",
    metrics: [
      { value: "1,000+", label: "Resumes in month one" },
      { value: "8 weeks", label: "Concept to launch" },
      { value: "AI-powered", label: "Resume tailoring" },
    ],
    about: [
      "Resumify is an AI-powered resume builder that generated over 1,000 resumes in its first month. Job seekers paste any job description and Resumify tailors their resume for it, surfacing the right keywords, suggesting edits, and generating interview questions tuned to their experience.",
      "Built end to end by TehcHouse: product design, AI integration, backend architecture and production deployment, all in 8 weeks.",
    ],
    scope: ["Product Design", "AI Integration", "Backend & API Architecture", "Deployment & Launch Support"],
    timeline: { value: "8 weeks", note: "From concept and design to AI integration and production-ready launch." },
    stack: ["TypeScript", "Supabase", "OpenRouter", "Vercel"],
    quote: {
      text: "Tehc House brought our vision to life with incredible speed and precision. Their team truly understands how to build products that scale.",
      author: "Resumify Team",
    },
  },
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm text-[#B0B0B0]">
          <span className="shrink-0 font-mono text-xs text-brand-orange mt-0.5">{"//"}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function CaseStudyCard({ study }: { study: CaseStudy }) {
  const { name, logo, tag, subtitle, url, metrics, about, scope, timeline, stack, quote } = study;
  const details = [
    { title: "[ Project scope ]", body: <List items={scope} /> },
    timeline && {
      title: "[ Timeline ]",
      body: (
        <>
          <p className="mb-2 font-heading text-3xl font-medium tracking-[-0.03em] text-white">
            {timeline.value}
          </p>
          <p className="text-sm leading-relaxed text-[#B0B0B0]">{timeline.note}</p>
        </>
      ),
    },
    stack && { title: "[ Tech stack ]", body: <List items={stack} /> },
  ].filter(Boolean) as { title: string; body: ReactNode }[];

  return (
    <article className="border border-border bg-surface/60">
      <div className="border-b border-border p-8 md:p-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-[520px]">
            <p className={`${label} mb-4 text-brand-orange`}>[ {tag} ]</p>
            {logo ? (
              <Image src={logo.src} alt={name} width={logo.w} height={logo.h} className="mb-4 h-8 w-auto" />
            ) : (
              <h2 className="mb-3 text-[clamp(28px,3vw,40px)] font-medium leading-[1.05] tracking-[-0.03em]">
                {name}
              </h2>
            )}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <p className="text-sm text-[#8C8C8C]">{subtitle}</p>
              {url && (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-brand-orange transition-colors hover:text-brand-orange-hover"
                >
                  Visit site ↗
                </a>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-10 md:gap-14">
            {metrics.map(({ value, label: metricLabel }) => (
              <div key={metricLabel}>
                <p className="whitespace-nowrap font-heading text-[32px] font-medium leading-none tracking-[-0.03em]">
                  {value}
                </p>
                <p className="mt-2 text-sm text-[#8C8C8C]">{metricLabel}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-b border-border p-8 md:p-14">
        <p className={`${label} mb-6`}>[ What it is ]</p>
        <div className="max-w-2xl space-y-4">
          {about.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-[#B0B0B0]">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <div className={`grid ${details.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"} ${quote ? "border-b border-border" : ""}`}>
        {details.map(({ title, body }, i) => (
          <div
            key={title}
            className={`p-8 md:p-12 ${i < details.length - 1 ? "border-b border-border md:border-b-0 md:border-r" : ""}`}
          >
            <p className={`${label} mb-5`}>{title}</p>
            {body}
          </div>
        ))}
      </div>

      {quote && (
        <div className="p-8 md:p-14">
          <p className={`${label} mb-6`}>[ Client ]</p>
          <blockquote className="border-l-2 border-brand-orange pl-6">
            <p className="mb-4 max-w-2xl font-heading text-xl font-medium leading-snug tracking-[-0.01em] text-white">
              &ldquo;{quote.text}&rdquo;
            </p>
            <cite className="text-sm not-italic text-[#8C8C8C]">{quote.author}</cite>
          </blockquote>
        </div>
      )}
    </article>
  );
}

export default function WorkPage() {
  return (
    <>
      <Nav />
      <main className="flex flex-col items-center px-6 pt-36 pb-24 md:px-12 md:pt-44 md:pb-32">
        <div className="w-full max-w-[1200px]">
          <p className={`${label} mb-8`}>[ Work ]</p>
          <h1 className={`${pageTitle} mb-6 max-w-[760px]`}>Already running in the field.</h1>
          <p className="mb-20 max-w-lg text-lg text-[#B0B0B0]">
            Operational systems for businesses, and products we&apos;ve taken from zero to millions of
            users. One acquisition and counting.
          </p>

          <div className="space-y-12">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.name} study={study} />
            ))}
          </div>

          <div className="mt-24 flex flex-col justify-between gap-6 border-t border-border pt-12 md:flex-row md:items-center">
            <div>
              <p className="mb-1 font-heading text-2xl font-medium tracking-[-0.02em]">
                Start with one workflow. See the results.
              </p>
              <p className="text-sm text-[#B0B0B0]">Book a 30-minute demo session.</p>
            </div>
            <Link href="/contact" className={`${primaryCta} shrink-0`}>
              Talk to us about your project
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
