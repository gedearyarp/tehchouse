import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { label, pageTitle, primaryCta } from "@/lib/styles";

export const metadata: Metadata = {
  title: "About | TehcHouse",
  description:
    "World-class engineering, local business understanding. TehcHouse builds the systems that run your operations.",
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

const founders = [
  {
    name: "I Gede Arya Raditya Parameswara",
    photo: "/team/arya.jpg",
    link: { href: "https://linkedin.com/in/gedearyarp", text: "linkedin.com/in/gedearyarp" },
    bio: [
      "Software Engineer at Google, ex-Amazon, Grab, Xendit. ICPC World Finals Playoff.",
      "Built PhotoSolve from zero, with no funding and no blueprint, to 3 million users worldwide. Profitable from day one and acquired by solvely.ai.",
    ],
  },
  {
    name: "Eldyn Yusuf",
    photo: "/team/eldyn.jpg",
    bio: [
      "Business Expert. MSc Entrepreneurship at UCL, researching what makes creator-led product launches sell.",
      "UCL School of Management Brand Ambassador, VC & PE Society.",
    ],
  },
];

const principles = [
  {
    title: "Start with one workflow",
    body: "A 4-week pilot on your highest-impact problem. You see results before you commit to a full rollout.",
  },
  {
    title: "Built around your process",
    body: "We map how your team actually works first, then build the system around it. No forcing you into generic software.",
  },
  {
    title: "We stay on",
    body: "We roll out step by step, train your team, and keep improving as you grow. We built PhotoSolve and maintained it through acquisition.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="flex flex-col items-center px-6 pt-36 pb-24 md:px-12 md:pt-44 md:pb-32">
        <div className="w-full max-w-[1200px]">
          <p className={`${label} mb-8`}>[ About ]</p>
          <h1 className={`${pageTitle} mb-6 max-w-[860px]`}>
            World-class engineering, local business understanding.
          </h1>
          <p className="mb-20 max-w-xl text-lg text-[#B0B0B0]">
            TehcHouse builds the systems that run your operations. We&apos;ve built a product to 3
            million users and sold it. Now we bring that engineering to businesses that still run on
            spreadsheets and chat.
          </p>

          {/* Team */}
          <div className="mb-16 border border-border">
            <div className="border-b border-border px-8 py-6 md:px-14">
              <p className={label}>[ Our team ]</p>
            </div>
            <div className="grid md:grid-cols-2">
              {founders.map(({ name, photo, link, bio }, i) => (
                <div
                  key={name}
                  className={`flex flex-col gap-8 p-8 md:p-14 ${i === 0 ? "border-b border-border md:border-b-0 md:border-r" : ""}`}
                >
                  <Image
                    src={photo}
                    alt={name}
                    width={480}
                    height={490}
                    className="h-[240px] w-[235px] object-cover"
                  />
                  <div>
                    <h2 className="mb-3 text-[28px] font-medium leading-[1.1] tracking-[-0.03em]">{name}</h2>
                    <p className="mb-5 font-mono text-[12px] tracking-[0.1em] text-brand-orange">[ CO-FOUNDER ]</p>
                    <div className="space-y-3">
                      {bio.map((line) => (
                        <p key={line} className="text-[15px] leading-relaxed text-[#B0B0B0]">
                          {line}
                        </p>
                      ))}
                    </div>
                    {link && (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-block text-sm text-[#8C8C8C] transition-colors hover:text-brand-orange"
                      >
                        {link.text} ↗
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border p-8 md:px-14">
              <p className={`${label} mb-6`}>[ Team has worked at ]</p>
              <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
                {workedAt.map(({ name, src, w, h, cls }) => (
                  <div key={name} className="opacity-50 transition-opacity hover:opacity-80">
                    <Image src={src} alt={name} width={w} height={h} className={`${cls} w-auto`} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* How we work */}
          <div className="mb-20">
            <p className={`${label} mb-10`}>[ How we work ]</p>
            <div className="grid border border-border md:grid-cols-3">
              {principles.map(({ title, body }, i) => (
                <div
                  key={title}
                  className={`p-8 md:p-10 ${i < principles.length - 1 ? "border-b border-border md:border-b-0 md:border-r" : ""}`}
                >
                  <p className="mb-3 font-heading text-xl font-medium tracking-[-0.01em] text-white">{title}</p>
                  <p className="text-[15px] leading-relaxed text-[#B0B0B0]">{body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col justify-between gap-6 border-t border-border pt-12 md:flex-row md:items-center">
            <p className="font-heading text-2xl font-medium tracking-[-0.02em]">Want to work together?</p>
            <Link href="/contact" className={`${primaryCta} shrink-0`}>
              Book a call
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
