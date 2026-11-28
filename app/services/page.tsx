import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { label, pageTitle, primaryCta, sectionTitle } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Services | TehcHouse",
  description:
    "Custom operational systems, dashboards and reporting, and automations built around how your business actually works. Start with a 4-week pilot.",
};

const solutions = [
  {
    id: "01",
    name: "Custom Operational Systems",
    short: "Internal tools and ERPs built around your actual workflow.",
    description:
      "We replace spreadsheets, paper forms and copy-pasting with one system that fits how your team already works, not the other way around.",
    deliverables: ["Internal tools & ERPs", "Attendance & field operations", "Approvals & workflows", "Admin & role-based access"],
  },
  {
    id: "02",
    name: "Dashboards & Reporting",
    short: "Real-time visibility for management, in one screen.",
    description:
      "Leadership stops waiting days for reports. Everything your team records shows up live, so problems surface before they get expensive.",
    deliverables: ["Executive dashboards", "Real-time KPIs", "Automated reports", "Data from every team in one place"],
  },
  {
    id: "03",
    name: "Automation & Integrations",
    short: "Connect your tools and automate alerts, straight to WhatsApp.",
    description:
      "We connect the tools you already use and automate the repetitive work, so the right person gets the right alert at the right time.",
    deliverables: ["WhatsApp alerts", "Tool & API integrations", "Automated workflows", "AI where it actually helps"],
  },
];

const steps = [
  { id: "1", name: "Discovery", duration: "1-2 weeks", body: "We map your workflows and find the highest-impact problem." },
  { id: "2", name: "Build", duration: "4 months", body: "We design and build the system around your process." },
  { id: "3", name: "Rollout", duration: "Monthly", body: "We launch step by step and train your team." },
  { id: "4", name: "Support", duration: "Monthly", body: "We maintain, improve, and add features as you grow." },
];

const packages = [
  { name: "Pilot", duration: "4 weeks", body: "One high-impact workflow, digitized end to end." },
  {
    name: "Full Rollout",
    duration: "4 months",
    body: "Complete operational system, executive dashboard, and WhatsApp alerts.",
  },
  { name: "Retainer", duration: "Monthly", body: "Maintenance, new features, and ongoing support." },
];

const questions = [
  {
    q: "Will you understand my industry?",
    a: "We start with discovery: we sit with your team, map how work actually flows and find the problem worth solving first. We've shipped for security services, wellness, retail, ed-tech and real estate.",
  },
  {
    q: "Do we have to change how we work?",
    a: "No. Off-the-shelf tools force you to adapt to them. We build around your existing process, then improve it step by step.",
  },
  {
    q: "Is it a big commitment?",
    a: "Start with a 4-week pilot on one workflow. If it works, roll out the full system. If it doesn't, you've only spent a month finding out.",
  },
  {
    q: "Can I rely on you long-term?",
    a: "We roll out with your team and stay on for support. We built PhotoSolve and maintained it through acquisition. We don't disappear after launch.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main className="flex flex-col items-center px-6 pt-36 pb-24 md:px-12 md:pt-44 md:pb-32">
        <div className="w-full max-w-[1200px]">
          <p className={`${label} mb-8`}>[ The solution ]</p>
          <h1 className={`${pageTitle} mb-6 max-w-[820px]`}>We build the systems that run your operations.</h1>
          <p className="mb-20 max-w-lg text-lg text-[#B0B0B0]">
            Built around how your business actually works, not generic software.
          </p>

          {/* Solutions */}
          <div className="mb-28 grid border border-border lg:grid-cols-3">
            {solutions.map(({ id, name, short, description, deliverables }, i) => (
              <div
                key={id}
                className={`p-8 md:p-10 ${i < solutions.length - 1 ? "border-b border-border lg:border-b-0 lg:border-r" : ""}`}
              >
                <p className="mb-6 font-mono text-sm text-brand-blue">{id}</p>
                <h2 className="mb-2 text-2xl font-medium leading-tight tracking-[-0.02em]">{name}</h2>
                <p className="mb-5 text-sm text-[#8C8C8C]">{short}</p>
                <p className="mb-6 text-[15px] leading-relaxed text-[#B0B0B0]">{description}</p>
                <ul className="space-y-2">
                  {deliverables.map((d) => (
                    <li key={d} className="flex gap-2.5 text-sm text-[#B0B0B0]">
                      <span className="mt-0.5 shrink-0 font-mono text-xs text-brand-orange">{"//"}</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* How we work */}
          <div className="mb-28">
            <p className={`${label} mb-6`}>[ How we work ]</p>
            <h2 className={`${sectionTitle} mb-14 max-w-[640px]`}>From first call to a system your team uses daily.</h2>
            <ol className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(({ id, name, duration, body }) => (
                <li key={id} className="bg-[#0D0D0D] p-8">
                  <span className="mb-10 inline-flex size-7 items-center justify-center border border-white/40 font-mono text-xs">
                    {id}
                  </span>
                  <p className="mb-3 flex flex-wrap items-baseline gap-x-3">
                    <span className="font-heading text-2xl font-medium tracking-[-0.02em]">{name}</span>
                    <span className="font-mono text-[11px] tracking-[0.12em] text-[#8C8C8C]">[ {duration} ]</span>
                  </p>
                  <p className="text-[15px] leading-relaxed text-[#B0B0B0]">{body}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Packages */}
          <div className="mb-28">
            <p className={`${label} mb-6`}>[ Packages ]</p>
            <h2 className={`${sectionTitle} mb-14 max-w-[640px]`}>Start small. Scale when it works.</h2>
            <div className="grid gap-5 md:grid-cols-3">
              {packages.map(({ name, duration, body }, i) => (
                <div
                  key={name}
                  className={`border p-8 md:p-10 ${i === 0 ? "border-brand-orange bg-brand-orange/[0.06]" : "border-border bg-surface/60"}`}
                >
                  <p className="mb-6 flex flex-wrap items-baseline gap-x-3">
                    <span className="font-heading text-[28px] font-medium tracking-[-0.03em]">{name}</span>
                    <span className="font-mono text-[11px] tracking-[0.12em] text-[#8C8C8C]">[ {duration} ]</span>
                  </p>
                  <p className="text-[15px] leading-relaxed text-[#B0B0B0]">{body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Common questions */}
          <div className="mb-20">
            <p className={`${label} mb-10`}>[ Common questions ]</p>
            <div className="border-t border-border">
              {questions.map(({ q, a }) => (
                <div key={q} className="border-b border-border py-8">
                  <p className="mb-3 font-heading text-xl font-medium tracking-[-0.01em] text-white">{q}</p>
                  <p className="max-w-2xl text-[15px] leading-relaxed text-[#B0B0B0]">{a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col justify-between gap-6 border-t border-border pt-12 md:flex-row md:items-center">
            <div>
              <p className="mb-1 font-heading text-2xl font-medium tracking-[-0.02em]">
                Start with one workflow. See the results.
              </p>
              <p className="text-sm text-[#B0B0B0]">Book a 30-minute demo session.</p>
            </div>
            <Link href="/contact" className={`${primaryCta} shrink-0`}>
              Get in touch
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
