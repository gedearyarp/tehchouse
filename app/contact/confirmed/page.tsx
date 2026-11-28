import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "You're booked | TehcHouse",
  description: "We'll see you on the call. Here's what to expect.",
};

export default function ConfirmedPage() {
  return (
    <>
      <Nav />
      <main className="flex flex-col items-center px-6 pt-36 pb-24 md:px-12 md:pt-44 md:pb-32">
      <div className="w-full max-w-xl">
        {/* Status indicator */}
        <div className="flex items-center gap-2 mb-8">
          <span className="inline-block w-2 h-2 rounded-full bg-[#e5641d]" />
          <p className="font-mono text-[12px] tracking-[0.18em] uppercase text-[#B0B0B0]">
            Booking confirmed
          </p>
        </div>

        <h1
          className="text-[clamp(40px,5vw,60px)] font-medium leading-[1.02] tracking-[-0.04em] text-white mb-6"
        >
          You&apos;re on
          <br />
          the calendar.
        </h1>

        <p className="text-muted-foreground text-lg mb-12">
          Check your email for the calendar invite. We&apos;ll see you on the call.
        </p>

        {/* What to expect box */}
        <div className="border border-border bg-card p-8 mb-10">
          <p className="font-mono text-[12px] tracking-[0.18em] uppercase text-[#B0B0B0] mb-6">
            What the demo looks like
          </p>
          <ul className="space-y-4">
            {[
              "30 minutes, no pitching. It's a conversation.",
              "We'll ask how your team works today and where it hurts most.",
              "You ask us anything: how we work, past projects, packages.",
              "If there's a fit, we send a proposal within 48 hours, usually starting with a 4-week pilot.",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                <span className="text-brand-orange font-mono text-xs shrink-0 mt-0.5">{"//"}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Who responds */}
        <div className="border border-border bg-card p-8 mb-10">
          <p className="font-mono text-[12px] tracking-[0.18em] uppercase text-[#B0B0B0] mb-4">
            Who you&apos;ll talk to
          </p>
          <p className="text-white font-semibold mb-1">Gede, co-founder of TehcHouse</p>
          <p className="text-sm text-muted-foreground">
            Software Engineer at Google, ex-Amazon, Grab, Xendit. Built PhotoSolve to 3M+ users before it was acquired.
            Now building the systems that run businesses&apos; operations.
          </p>
        </div>

        {/* Warm them up while they wait */}
        <div className="border-t border-border pt-8">
          <p className="text-sm text-faint mb-4">
            While you wait, see what we&apos;ve built:
          </p>
          <Link
            href="/work"
            className="inline-block text-muted-foreground text-sm underline underline-offset-4 hover:text-white transition-colors"
          >
            See our work →
          </Link>
        </div>
      </div>
      </main>
      <Footer />
    </>
  );
}
