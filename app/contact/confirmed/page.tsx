import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "You're booked — TehcHouse",
  description: "We'll see you on the call. Here's what to expect.",
};

export default function ConfirmedPage() {
  return (
    <>
      <Nav />
      <main className="pt-16 flex flex-col items-center px-6 py-20 md:py-32">
      <div className="w-full max-w-xl">
        {/* Status indicator */}
        <div className="flex items-center gap-2 mb-8">
          <span className="inline-block w-2 h-2 rounded-full bg-[#e5641d]" />
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint">
            Booking confirmed
          </p>
        </div>

        <h1
          className="text-4xl md:text-5xl font-extrabold leading-[1.05] text-white mb-6"
          style={{ fontFamily: "var(--font-archivo)" }}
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
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-6">
            What the call looks like
          </p>
          <ul className="space-y-4">
            {[
              "30 minutes, no pitching — it's a conversation.",
              "We'll ask about your project, timeline, and budget.",
              "You ask us anything: how we work, past projects, pricing.",
              "If there's a fit, we send a proposal within 48 hours.",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                <span className="text-brand-orange shrink-0 mt-0.5">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Who responds */}
        <div className="border border-border bg-card p-8 mb-10">
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-4">
            Who you&apos;ll talk to
          </p>
          <p className="text-white font-semibold mb-1">Gede — TehcHouse</p>
          <p className="text-sm text-muted-foreground">
            Founder. Built Photosolve to 3M+ users before it was acquired.
            Now building digital products for businesses that want to grow.
          </p>
        </div>

        {/* Warm them up while they wait */}
        <div className="border-t border-border pt-8">
          <p className="text-sm text-faint mb-4">
            While you wait — see what we&apos;ve built:
          </p>
          <Link
            href="/work"
            className="inline-block text-muted-foreground text-sm underline underline-offset-4 hover:text-white transition-colors"
          >
            View our work →
          </Link>
        </div>
      </div>
      </main>
      <Footer />
    </>
  );
}
