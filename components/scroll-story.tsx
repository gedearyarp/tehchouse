"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const ORANGE = [229, 100, 29];
const BLUE = [40, 154, 204];
const HEIGHTS = [70, 122, 176, 122, 70];
const MARKS = [0, 0.2, 0.44, 0.69, 0.88];

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const rnd = (i: number, k: number) => {
  const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return s - Math.floor(s);
};
const tint = (base: number[], to: number[], t: number) =>
  `rgb(${base.map((v, i) => Math.round(mix(v, to[i], t))).join(",")})`;
const orange = (a: number) => `rgba(${ORANGE.join(",")},${a.toFixed(3)})`;
const blue = (a: number) => `rgba(${BLUE.join(",")},${a.toFixed(3)})`;

const label = "font-mono text-[12px] tracking-[0.18em] mb-[18px]";
const heading =
  "font-medium text-[clamp(34px,4.4vw,58px)] leading-[1.02] tracking-[-0.035em] text-white";
const body = "mt-5 text-[17px] leading-[1.6] text-[#B0B0B0] max-w-[440px]";

export function ScrollStory() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [vw, setVw] = useState(1440);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = trackRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - Math.min(window.innerHeight, 960);
      setP(total > 0 ? clamp(-r.top / total) : 0);
      setVw(window.innerWidth);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const narrow = vw < 820;
  const seg = (a: number, b: number) => clamp((p - a) / (b - a));

  // Phases: scatter -> grid (e1), grid -> house (e2), lights on (e3), pull back (e4)
  const e1 = ease(seg(0.16, 0.42));
  const e2 = ease(seg(0.45, 0.68));
  const e3 = ease(seg(0.7, 0.86));
  const e4 = ease(seg(0.87, 1));
  // Blue spotlight belongs to Discovery and fades once the build starts
  const spot = clamp(ease(seg(0.18, 0.3)) * (1 - 0.9 * ease(seg(0.44, 0.6))) + 0.2 * e4);

  const blocks = [];
  for (let j = 0; j < 5; j++) {
    for (let i = 0; i < 5; i++) {
      const n = j * 5 + i;
      const [r1, r2, r3, r4, r5] = [1, 2, 3, 4, 5].map((k) => rnd(n, k));
      const drift = (1 - e1) * Math.sin(p * 18 + n) * 14;
      const x = mix((r1 - 0.5) * 1150, (i - 2) * 68 - 32, e1);
      const y = mix((r2 - 0.5) * 820, (j - 2) * 68 - 32, e1) + drift;
      const z = mix(r3 * 420 - 60, 0, e1);
      const rot = mix((r4 - 0.5) * 260, 0, e1);
      const opacity = mix(0.3 + 0.55 * r5, 1, e1);
      const h = mix(6, HEIGHTS[i], e2);
      const lit = ease(seg(0.7 + r5 * 0.13, 0.74 + r5 * 0.13)) * (r5 > 0.18 ? 1 : 0.25);
      const windows = (deg: number): CSSProperties =>
        h > 24
          ? {
              backgroundImage: `repeating-linear-gradient(${deg}deg,transparent 0 13px,${orange(
                0.85 * lit,
              )} 13px 19px)`,
            }
          : {};
      blocks.push(
        <div
          key={n}
          className="absolute left-0 top-0 size-16"
          style={{
            transformStyle: "preserve-3d",
            transform: `translate3d(${x}px,${y}px,${z}px) rotateZ(${rot}deg)`,
          }}
        >
          <div
            className="absolute inset-0 border border-white/[0.08]"
            style={{
              opacity,
              transform: `translateZ(${h}px)`,
              background: tint([34, 34, 34], ORANGE, (i === 2 ? 0.8 : 0.3) * lit),
              boxShadow: `0 0 ${46 * lit}px ${orange(0.4 * lit)}`,
            }}
          />
          <div
            className="absolute left-0 top-16 w-16 border border-white/[0.05] origin-top"
            style={{
              opacity,
              height: h,
              transform: "rotateX(90deg)",
              backgroundColor: tint([24, 24, 24], ORANGE, 0.1 * lit),
              ...windows(0),
            }}
          />
          <div
            className="absolute left-16 top-0 h-16 border border-white/[0.05] origin-left"
            style={{
              opacity,
              width: h,
              transform: "rotateY(-90deg)",
              backgroundColor: tint([16, 16, 16], BLUE, 0.18 * spot),
              ...windows(90),
            }}
          />
        </div>,
      );
    }
  }

  const left = narrow ? 50 : mix(64, 50, e4);
  const top = narrow ? 40 : mix(52, 38, e4);
  const scale = mix(0.92, 1.12, e2) * mix(1, 0.72, e4) * (narrow ? 0.62 : 1);

  const caption = (a: number, b: number): CSSProperties => {
    const inn = a <= 0 ? 1 : ease(seg(a, a + 0.05));
    const out = ease(seg(b - 0.05, b));
    return {
      gridArea: "1 / 1",
      opacity: inn * (1 - out),
      transform: `translateY(${(1 - inn) * 28 - out * 28}px)`,
    };
  };
  const fin = ease(seg(0.9, 0.97));
  let active = 0;
  MARKS.forEach((m, k) => {
    if (p >= m) active = k;
  });

  return (
    <div ref={trackRef} className="relative h-[4400px]">
      <div
        className="sticky top-0 h-[min(100vh,960px)] overflow-hidden"
        style={{ perspective: 1700, perspectiveOrigin: "50% 35%" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(60% 60% at 0% 0%,${orange(
              0.34 * mix(1, 0.35, e1),
            )},transparent 72%),radial-gradient(55% 60% at 100% 100%,${blue(
              0.26 * (1 - 0.6 * e3),
            )},transparent 72%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 h-full w-[820px]"
          style={{
            left: `${left}%`,
            transform: "translateX(-50%)",
            opacity: spot,
            background: `radial-gradient(ellipse 42% 88% at 50% 0%,${blue(0.55)},${blue(
              0.14,
            )} 48%,transparent 76%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[620px] w-[980px] rounded-full"
          style={{
            left: `${left}%`,
            top: `${top + 6}%`,
            transform: "translate(-50%,-50%)",
            opacity: 0.1 + 0.9 * e3,
            background: `radial-gradient(closest-side,${orange(0.26)},${orange(0)})`,
          }}
        />

        <div
          aria-hidden="true"
          className="absolute size-0"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            transformStyle: "preserve-3d",
            transform: `scale(${scale}) rotateX(${mix(64, 57, e2)}deg) rotateZ(${
              mix(28, 45, e1) + e4 * 14
            }deg)`,
          }}
        >
          <div
            className="absolute -left-[714px] -top-[714px] size-[1428px]"
            style={{
              transform: "translateZ(-1px)",
              opacity: mix(0.15, 1, e1) * mix(1, 0.45, e3),
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.05) 1px,transparent 1px)",
              backgroundSize: "68px 68px",
              backgroundPosition: "-2px -2px",
            }}
          />
          {blocks}
        </div>

        <div
          className={`pointer-events-none absolute grid items-center ${
            narrow ? "left-[6%] right-[6%] bottom-[9%]" : "left-[6%] inset-y-0 w-[min(480px,36%)]"
          }`}
        >
          <div style={caption(0, 0.2)}>
            <p className={`${label} text-[#8C8C8C]`}>[ 01 THE PROBLEM ]</p>
            <h1 className={heading}>Scattered data. Manual work that doesn&apos;t scale.</h1>
            <p className={body}>
              Information lives in chats, emails and spreadsheets, with no single source of truth.
            </p>
          </div>
          <div style={caption(0.2, 0.44)}>
            <p className={`${label} text-brand-blue`}>[ 02 DISCOVERY · 1-2 WEEKS ]</p>
            <h2 className={heading}>We dig for the real problem.</h2>
            <p className={body}>
              We interview your team, map your workflows and find the pain points that matter
              most. Then we design the solution around them.
            </p>
          </div>
          <div style={caption(0.44, 0.69)}>
            <p className={`${label} text-[#8C8C8C]`}>[ 03 BUILD · 4 MONTHS ]</p>
            <h2 className={heading}>We build the systems that run your operations.</h2>
            <p className={body}>Built around how your business actually works, not generic software.</p>
          </div>
          <div style={caption(0.69, 0.88)}>
            <p className={`${label} text-brand-orange`}>[ 04 ROLLOUT &amp; SUPPORT ]</p>
            <h2 className={heading}>Then we turn the lights on.</h2>
            <p className={body}>
              We launch step by step, train your team, and keep improving as you grow.
            </p>
          </div>
        </div>

        <div
          className="absolute inset-x-[5%] bottom-[8%] text-center"
          style={{
            opacity: fin,
            transform: `translateY(${(1 - fin) * 30}px)`,
            pointerEvents: fin > 0.5 ? "auto" : "none",
          }}
        >
          <p className="font-mono text-[12px] tracking-[0.22em] text-brand-orange mb-4">TEHCHOUSE</p>
          <h2 className="mx-auto max-w-[960px] font-medium text-[clamp(38px,5.4vw,76px)] leading-none tracking-[-0.04em] text-white">
            Start with one workflow. See the results.
          </h2>
          <Link
            href="/contact"
            className="mt-8 inline-flex min-h-[50px] items-center rounded-none bg-brand-orange px-7 text-[15px] font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-brand-orange-hover"
          >
            Book a 30-minute demo
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] text-[#8C8C8C]"
          style={{ opacity: 1 - seg(0, 0.04) }}
        >
          SCROLL
          <div className="h-10 w-px bg-gradient-to-b from-[#8C8C8C] to-transparent" />
        </div>

        {!narrow && (
          <div
            aria-hidden="true"
            className="absolute right-8 top-1/2 flex -translate-y-1/2 flex-col items-end gap-3.5"
          >
            {MARKS.map((_, k) => (
              <div
                key={k}
                className="flex items-center gap-2.5 font-mono text-[11px]"
                style={{ color: k === active ? "#E5641D" : "#666666" }}
              >
                0{k + 1}
                <div
                  className="h-0.5"
                  style={{
                    width: k === active ? 28 : 12,
                    background: k === active ? "#E5641D" : "#333333",
                  }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
