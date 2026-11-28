import Link from "next/link";
import Image from "next/image";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { BrandLogos } from "@/components/brand-logos";
import { ScrollStory } from "@/components/scroll-story";

const label = "font-mono text-[12px] tracking-[0.18em] text-[#B0B0B0]";

const problems = [
  {
    title: "Manual work that doesn't scale",
    body: "Spreadsheets, paper forms, and copy-pasting between tools.",
    icon: (
      <>
        <circle cx="28" cy="28" r="25" />
        <circle cx="28" cy="32" r="17" />
        <circle cx="28" cy="37" r="10" />
        <path d="M36 4l5 3-5 3" />
      </>
    ),
  },
  {
    title: "Scattered data",
    body: "Information lives in chats, emails, and files, with no single source of truth.",
    icon: (
      <>
        <circle cx="10" cy="12" r="6" />
        <rect x="40" y="5" width="11" height="11" />
        <rect x="22" y="22" width="12" height="12" />
        <rect x="5" y="40" width="11" height="11" />
        <circle cx="46" cy="45" r="6" />
        <path d="M15 16l7 7M34 22l7-6M16 40l7-6M34 34l7 7" />
      </>
    ),
  },
  {
    title: "No real-time visibility",
    body: "Leadership waits days for reports instead of seeing what's happening now.",
    icon: (
      <>
        <circle cx="28" cy="28" r="25" />
        <circle cx="28" cy="28" r="14" />
        <circle cx="28" cy="28" r="4" />
        <path d="M28 28V3a25 25 0 0 1 18 8z" />
      </>
    ),
  },
  {
    title: "Software that doesn't fit",
    body: "Off-the-shelf tools force you to change how you work, not the other way around.",
    icon: (
      <>
        <circle cx="28" cy="28" r="25" />
        <rect x="18" y="18" width="20" height="20" />
        <path d="M18 18l20 20M38 18L18 38M28 3v15M28 38v15M3 28h15M38 28h15" />
      </>
    ),
  },
];

const solutions = [
  {
    title: "Custom Operational Systems",
    body: "Internal tools and ERPs built around your actual workflow.",
    icon: (
      <>
        <rect x="18" y="18" width="16" height="16" />
        <rect x="22" y="22" width="8" height="8" />
        <rect x="3" y="3" width="8" height="8" />
        <rect x="22" y="3" width="8" height="8" />
        <rect x="41" y="3" width="8" height="8" />
        <rect x="3" y="41" width="8" height="8" />
        <rect x="22" y="41" width="8" height="8" />
        <rect x="41" y="41" width="8" height="8" />
        <path d="M11 11l7 7M41 11l-7 7M11 41l7-7M41 41l-7-7M26 11v7M26 34v7" />
      </>
    ),
  },
  {
    title: "Dashboards & Reporting",
    body: "Real-time visibility for management, in one screen.",
    icon: (
      <>
        <rect x="2" y="4" width="48" height="44" />
        <path d="M10 26v-6M16 26v-9M22 26v-12M28 26v-15" />
        <circle cx="40" cy="17" r="6" />
        <path d="M8 40l10-6 10 3 14-8" />
      </>
    ),
  },
  {
    title: "Automation & Integrations",
    body: "Connect your tools and automate alerts, straight to WhatsApp.",
    icon: (
      <>
        <circle cx="26" cy="26" r="7" />
        <circle cx="26" cy="26" r="3" />
        <circle cx="12" cy="6" r="3" />
        <circle cx="26" cy="6" r="3" />
        <circle cx="40" cy="6" r="3" />
        <circle cx="12" cy="46" r="3" />
        <circle cx="26" cy="46" r="3" />
        <circle cx="40" cy="46" r="3" />
        <rect x="1" y="22" width="8" height="8" />
        <rect x="43" y="22" width="8" height="8" />
        <path d="M9 26h10M33 26h10M26 9v10M26 33v10M12 9v4h28V9M12 43v-4h28v4" />
      </>
    ),
  },
];

const results = [
  { from: "Paper attendance", to: "Digital, verified check-ins" },
  { from: "Reports via chat", to: "One live dashboard" },
  { from: "Days to compile reports", to: "Real-time visibility" },
];

const pastClients = [
  {
    name: "PhotoSolve",
    url: "https://photosolve.io",
    tag: "Acquired · 2025",
    highlight: true,
    body: "AI homework solver that reached the Top 10 on the App Store. Brand, mobile app, web app and AI, built end to end.",
    metrics: [
      { value: "3M+", label: "Users" },
      { value: "4 wks", label: "To launch" },
    ],
  },
  {
    name: "Tubbu",
    url: "https://tubbuwellness.com",
    tag: "Booking platform",
    body: "Class booking, credit packs and online payments for a yoga and recovery studio in Yogyakarta.",
    metrics: [
      { value: "Rp100M+", label: "Monthly revenue" },
      { value: "10 wks", label: "To launch" },
    ],
  },
  {
    name: "Habita Space",
    url: "https://habita.space",
    tag: "Property listing",
    body: "AI-native rental discovery for Los Angeles, with a map-first interface and a built-in assistant.",
    metrics: [
      { value: "LA", label: "Real estate market" },
      { value: "12 wks", label: "To launch" },
    ],
  },
  {
    name: "Beyond Running",
    url: "https://beyond-running.com",
    tag: "E-commerce",
    wide: true,
    body: "Online store and community hub for an Indonesian running brand: apparel collections, community programs and editorial.",
    metrics: [
      { value: "+40%", label: "Purchase rate" },
      { value: "10 wks", label: "To launch" },
    ],
  },
  {
    name: "Resumify",
    url: "https://resumify.id",
    tag: "AI product",
    wide: true,
    body: "AI resume builder that tailors a resume to any job description and preps you for the interview.",
    metrics: [
      { value: "1,000+", label: "Resumes month 1" },
      { value: "8 wks", label: "To launch" },
    ],
  },
];

const team = [
  {
    name: "I Gede Arya Raditya Parameswara",
    photo: "/team/arya.jpg",
    bio: "Software Engineer at Google, ex-Amazon, Grab, Xendit. ICPC World Finals Playoff.",
  },
  {
    name: "Eldyn Yusuf",
    photo: "/team/eldyn.jpg",
    bio: "Business Expert. MSc Entrepreneurship at UCL, researching what makes creator-led product launches sell. UCL School of Management Brand Ambassador, VC & PE Society.",
  },
];

export default function HomePage() {
  return (
    <>
      <Nav />

      <main>
        <ScrollStory />

        <BrandLogos />

        {/* The problem */}
        <section
          id="problem"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(229,100,29,0.22), transparent 75%)",
          }}
        >
          <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-12 md:py-36">
            <p className={`${label} mb-16`}>[ THE PROBLEM ]</p>
            <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {problems.map(({ title, body, icon }) => (
                <div key={title}>
                  <svg
                    aria-hidden="true"
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.4"
                  >
                    {icon}
                  </svg>
                  <h3 className="mt-7 mb-3 text-2xl font-medium leading-[1.15] tracking-[-0.02em]">
                    {title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#B0B0B0]">{body}</p>
                </div>
              ))}
            </div>
            <div className="mt-24 flex flex-col gap-6 border-t border-border pt-14 md:flex-row md:items-baseline md:gap-16">
              <p className={`${label} shrink-0`}>[ THE RESULT ]</p>
              <p className="font-heading text-[clamp(30px,3.6vw,50px)] font-medium leading-[1.05] tracking-[-0.035em]">
                Higher costs, slower decisions, and problems you only find out about too late.
              </p>
            </div>
          </div>
        </section>

        {/* The solution */}
        <section
          id="solution"
          className="border-t border-border"
          style={{
            background:
              "radial-gradient(ellipse 55% 70% at 100% 100%, rgba(40,154,204,0.24), transparent 74%)",
          }}
        >
          <div className="mx-auto grid max-w-[1200px] items-center gap-16 px-6 py-24 md:px-12 md:py-36 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className={`${label} mb-10`}>[ THE SOLUTION ]</p>
              <h2 className="text-[clamp(38px,4.8vw,66px)] font-medium leading-none tracking-[-0.04em]">
                We build the systems that run your operations.
              </h2>
              <p className="mt-7 text-lg leading-relaxed text-[#B0B0B0]">
                Built around how your business actually works, not generic software.
              </p>
            </div>
            <div className="flex flex-col gap-11">
              {solutions.map(({ title, body, icon }) => (
                <div key={title} className="flex items-start gap-7">
                  <svg
                    aria-hidden="true"
                    width="52"
                    height="52"
                    viewBox="0 0 52 52"
                    fill="none"
                    stroke="#289ACC"
                    strokeWidth="1.5"
                    className="shrink-0"
                  >
                    {icon}
                  </svg>
                  <div>
                    <h3 className="mb-2 text-2xl font-medium tracking-[-0.02em]">{title}</h3>
                    <p className="text-[15px] leading-relaxed text-[#B0B0B0]">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Proof */}
        <section
          id="work"
          className="border-t border-border"
          style={{
            background:
              "radial-gradient(ellipse 50% 50% at 0% 100%, rgba(229,100,29,0.22), transparent 72%)",
          }}
        >
          <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-12 md:py-36">
            <p className={`${label} mb-14`}>PROOF | ALREADY RUNNING IN THE FIELD</p>

            <div className="grid gap-12 border border-border bg-surface p-8 md:p-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="mb-7 font-mono text-[12px] tracking-[0.18em] text-brand-orange">
                  [ FEATURED CLIENT ]
                </p>
                <h2 className="text-[clamp(32px,3.4vw,46px)] font-medium leading-[1.02] tracking-[-0.035em]">
                  A security services company in Jakarta
                </h2>
                <p className={`${label} mt-9 mb-2.5`}>WHAT WE BUILD</p>
                <p className="text-[17px] leading-relaxed text-[#D6D6D6]">
                  An executive management and operational control system, used daily across the
                  field team.
                </p>
              </div>
              <div>
                <p className={`${label} mb-5`}>RESULTS</p>
                <div className="border-t border-border">
                  {results.map(({ from, to }) => (
                    <div
                      key={from}
                      className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border py-5 text-lg"
                    >
                      <span className="text-[#8C8C8C]">{from}</span>
                      <span className="text-brand-orange">→</span>
                      <span>{to}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-28 mb-10 flex items-end justify-between gap-5">
              <p className={label}>[ PAST CLIENTS ]</p>
              <Link
                href="/work"
                className="text-[15px] text-[#B0B0B0] transition-colors hover:text-white"
              >
                View all case studies →
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
              {pastClients.map(({ name, url, tag, highlight, wide, body, metrics }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex flex-col gap-7 border border-border bg-surface p-9 transition-colors duration-150 hover:bg-surface-2 ${
                    wide ? "lg:col-span-3" : "lg:col-span-2"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-heading text-[30px] font-medium tracking-[-0.03em]">
                      {name}
                    </span>
                    <span
                      className={`whitespace-nowrap border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] ${
                        highlight
                          ? "border-brand-orange text-brand-orange"
                          : "border-[#444444] text-[#B0B0B0]"
                      }`}
                    >
                      {tag}
                    </span>
                  </div>
                  <p className="text-[15px] leading-relaxed text-[#B0B0B0]">{body}</p>
                  <div className="mt-auto flex gap-8 border-t border-border pt-6">
                    {metrics.map(({ value, label: metricLabel }) => (
                      <div key={metricLabel}>
                        <p className="whitespace-nowrap font-heading text-[34px] font-medium leading-none tracking-[-0.03em]">
                          {value}
                        </p>
                        <p className="mt-2 text-sm text-[#B0B0B0]">{metricLabel}</p>
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-[#B0B0B0] transition-colors duration-150 group-hover:text-brand-orange">
                    Visit site →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section
          id="team"
          className="border-t border-border"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 50% 100%, rgba(229,100,29,0.22), transparent 74%)",
          }}
        >
          <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-12 md:py-36">
            <p className={`${label} mb-10`}>[ OUR TEAM ]</p>
            <h2 className="mb-18 max-w-[860px] text-[clamp(36px,4.4vw,60px)] font-medium leading-[1.02] tracking-[-0.04em]">
              World-class engineering, local business understanding.
            </h2>
            <div className="grid gap-12 md:grid-cols-2 md:gap-20">
              {team.map(({ name, photo, bio }) => (
                <div key={name} className="flex flex-col gap-7 sm:flex-row sm:items-start">
                  <Image
                    src={photo}
                    alt={name}
                    width={480}
                    height={490}
                    className="h-[184px] w-[180px] shrink-0 object-cover"
                  />
                  <div>
                    <h3 className="mb-3.5 text-[26px] font-medium leading-[1.15] tracking-[-0.02em]">
                      {name}
                    </h3>
                    <p className="mb-2.5 font-mono text-[12px] tracking-[0.1em] text-brand-orange">
                      [ CO-FOUNDER ]
                    </p>
                    <p className="text-[15px] leading-relaxed text-[#B0B0B0]">{bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section
          className="border-t border-border text-center"
          style={{
            background:
              "radial-gradient(ellipse 70% 80% at 20% 0%, rgba(40,154,204,0.42), transparent 72%)",
          }}
        >
          <div className="mx-auto max-w-[1200px] px-6 py-32 md:px-12 md:py-48">
            <h2 className="mx-auto max-w-[900px] text-[clamp(38px,5.2vw,72px)] font-medium leading-none tracking-[-0.04em]">
              Start with one workflow. See the results.
            </h2>
            <p className="mx-auto mt-6 max-w-[520px] text-[19px] leading-relaxed text-[#D6D6D6]">
              Book a 30-minute demo session.
            </p>
            <Link
              href="/contact"
              className="mt-10 inline-flex min-h-[52px] items-center rounded-none bg-brand-orange px-8 text-base font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-brand-orange-hover"
            >
              Book a demo →
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
