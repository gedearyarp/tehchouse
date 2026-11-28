"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Performance notes:
// - Scroll progress is applied imperatively in a rAF loop (no React re-render per frame).
// - Every animated property is transform or opacity, so the compositor does the work.
//   Colour changes (lit windows, glows, blue tint) are separate pre-painted layers whose
//   opacity is animated; block heights use scale instead of width/height.
// - Progress is eased toward the scroll position so stepped mouse-wheel input still
//   reads as smooth motion.

const HEIGHTS = [70, 122, 176, 122, 70];
const MARKS = [0, 0.2, 0.44, 0.69, 0.88];
const SMOOTHING = 0.14;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const rnd = (i: number, k: number) => {
  const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return s - Math.floor(s);
};

const BLOCKS = Array.from({ length: 25 }, (_, n) => {
  const i = n % 5;
  const j = Math.floor(n / 5);
  const [r1, r2, r3, r4, r5] = [1, 2, 3, 4, 5].map((k) => rnd(n, k));
  return { n, i, j, r1, r2, r3, r4, r5, h: HEIGHTS[i] };
});

const ORANGE_STRIPES =
  "repeating-linear-gradient(DEG,transparent 0 13px,rgba(229,100,29,0.85) 13px 19px)";

type BlockRefs = {
  wrap: HTMLDivElement | null;
  top: HTMLDivElement | null;
  topLit: HTMLDivElement | null;
  front: HTMLDivElement | null;
  frontLit: HTMLDivElement | null;
  right: HTMLDivElement | null;
  rightLit: HTMLDivElement | null;
  rightBlue: HTMLDivElement | null;
};

const label = "font-mono text-[12px] tracking-[0.18em] mb-[18px]";
const heading =
  "font-medium text-[clamp(34px,4.4vw,58px)] leading-[1.02] tracking-[-0.035em] text-white";
const body = "mt-5 text-[17px] leading-[1.6] text-[#B0B0B0] max-w-[440px]";
const layer = "pointer-events-none absolute will-change-[opacity,transform]";

export function ScrollStory() {
  const trackRef = useRef<HTMLDivElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const hazeOrangeRef = useRef<HTMLDivElement>(null);
  const hazeBlueRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const finalRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const railRefs = useRef<(HTMLDivElement | null)[]>([]);
  const blockRefs = useRef<BlockRefs[]>(BLOCKS.map(() => ({} as BlockRefs)));
  const [narrow, setNarrow] = useState(false);
  const narrowRef = useRef(false);

  useEffect(() => {
    let raf = 0;
    let target = 0;
    let current = -1;
    let activeMark = -1;

    const readTarget = () => {
      const el = trackRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - Math.min(window.innerHeight, 960);
      target = total > 0 ? clamp(-r.top / total) : 0;
    };

    const apply = (p: number) => {
      const isNarrow = narrowRef.current;
      const seg = (a: number, b: number) => clamp((p - a) / (b - a));
      const e1 = ease(seg(0.16, 0.42));
      const e2 = ease(seg(0.45, 0.68));
      const e3 = ease(seg(0.7, 0.86));
      const e4 = ease(seg(0.87, 1));
      const spot = clamp(ease(seg(0.18, 0.3)) * (1 - 0.9 * ease(seg(0.44, 0.6))) + 0.2 * e4);

      for (const b of BLOCKS) {
        const refs = blockRefs.current[b.n];
        if (!refs.wrap) continue;
        const drift = (1 - e1) * Math.sin(p * 18 + b.n) * 14;
        const x = mix((b.r1 - 0.5) * 1150, (b.i - 2) * 68 - 32, e1);
        const y = mix((b.r2 - 0.5) * 820, (b.j - 2) * 68 - 32, e1) + drift;
        const z = mix(b.r3 * 420 - 60, 0, e1);
        const rot = mix((b.r4 - 0.5) * 260, 0, e1);
        const opacity = String(mix(0.3 + 0.55 * b.r5, 1, e1));
        const k = mix(6 / b.h, 1, e2);
        const lit = ease(seg(0.7 + b.r5 * 0.13, 0.74 + b.r5 * 0.13)) * (b.r5 > 0.18 ? 1 : 0.25);
        const windows = String(k * b.h > 24 ? lit : 0);

        refs.wrap.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateZ(${rot}deg)`;
        refs.top!.style.transform = `translateZ(${k * b.h}px)`;
        refs.top!.style.opacity = opacity;
        refs.topLit!.style.opacity = String(lit);
        refs.front!.style.transform = `rotateX(90deg) scaleY(${k})`;
        refs.front!.style.opacity = opacity;
        refs.frontLit!.style.opacity = windows;
        refs.right!.style.transform = `rotateY(-90deg) scaleX(${k})`;
        refs.right!.style.opacity = opacity;
        refs.rightLit!.style.opacity = windows;
        refs.rightBlue!.style.opacity = String(spot);
      }

      const left = isNarrow ? 50 : mix(64, 50, e4);
      const top = isNarrow ? 40 : mix(52, 38, e4);
      const scale = mix(0.92, 1.12, e2) * mix(1, 0.72, e4) * (isNarrow ? 0.62 : 1);
      const stage = floorRef.current!.parentElement!;
      const vw = stage.clientWidth;
      const vh = stage.clientHeight;
      const cx = (left / 100) * vw;
      const cy = (top / 100) * vh;

      floorRef.current!.style.transform = `translate3d(${cx}px,${cy}px,0) scale(${scale}) rotateX(${mix(
        64,
        57,
        e2,
      )}deg) rotateZ(${mix(28, 45, e1) + e4 * 14}deg)`;
      gridRef.current!.style.opacity = String(mix(0.15, 1, e1) * mix(1, 0.45, e3));
      hazeOrangeRef.current!.style.opacity = String(mix(1, 0.35, e1));
      hazeBlueRef.current!.style.opacity = String(1 - 0.6 * e3);
      spotRef.current!.style.opacity = String(spot);
      spotRef.current!.style.transform = `translate3d(${cx - 410}px,0,0)`;
      glowRef.current!.style.opacity = String(0.1 + 0.9 * e3);
      glowRef.current!.style.transform = `translate3d(${cx - 490}px,${(top / 100 + 0.06) * vh - 310}px,0)`;

      const windowsMap: [number, number][] = [
        [0, 0.2],
        [0.2, 0.44],
        [0.44, 0.69],
        [0.69, 0.88],
      ];
      windowsMap.forEach(([a, b], idx) => {
        const el = captionRefs.current[idx];
        if (!el) return;
        const inn = a <= 0 ? 1 : ease(seg(a, a + 0.05));
        const out = ease(seg(b - 0.05, b));
        el.style.opacity = String(inn * (1 - out));
        el.style.transform = `translate3d(0,${(1 - inn) * 28 - out * 28}px,0)`;
      });

      const fin = ease(seg(0.9, 0.97));
      finalRef.current!.style.opacity = String(fin);
      finalRef.current!.style.transform = `translate3d(0,${(1 - fin) * 30}px,0)`;
      finalRef.current!.style.pointerEvents = fin > 0.5 ? "auto" : "none";
      hintRef.current!.style.opacity = String(1 - seg(0, 0.04));

      let active = 0;
      MARKS.forEach((m, k) => {
        if (p >= m) active = k;
      });
      if (active !== activeMark) {
        activeMark = active;
        railRefs.current.forEach((el, k) => el?.toggleAttribute("data-active", k === active));
      }
    };

    const tick = () => {
      raf = 0;
      readTarget();
      const diff = target - current;
      current = current < 0 || Math.abs(diff) < 0.0005 ? target : current + diff * SMOOTHING;
      apply(current);
      if (current !== target) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onResize = () => {
      const isNarrow = window.innerWidth < 820;
      narrowRef.current = isNarrow;
      setNarrow(isNarrow);
      current = target;
      kick();
    };

    onResize();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const setBlockRef = (n: number, key: keyof BlockRefs) => (el: HTMLDivElement | null) => {
    blockRefs.current[n][key] = el;
  };

  return (
    <div ref={trackRef} className="relative h-[4400px]">
      <div
        className="sticky top-0 h-[min(100vh,960px)] overflow-hidden"
        style={{ perspective: 1700, perspectiveOrigin: "50% 35%" }}
      >
        <div
          ref={hazeOrangeRef}
          aria-hidden="true"
          className={`${layer} inset-0`}
          style={{ background: "radial-gradient(60% 60% at 0% 0%,rgba(229,100,29,0.34),transparent 72%)" }}
        />
        <div
          ref={hazeBlueRef}
          aria-hidden="true"
          className={`${layer} inset-0`}
          style={{ background: "radial-gradient(55% 60% at 100% 100%,rgba(40,154,204,0.26),transparent 72%)" }}
        />
        <div
          ref={spotRef}
          aria-hidden="true"
          className={`${layer} left-0 top-0 h-full w-[820px] opacity-0`}
          style={{
            background:
              "radial-gradient(ellipse 42% 88% at 50% 0%,rgba(40,154,204,0.55),rgba(40,154,204,0.14) 48%,transparent 76%)",
          }}
        />
        <div
          ref={glowRef}
          aria-hidden="true"
          className={`${layer} left-0 top-0 h-[620px] w-[980px] opacity-0`}
          style={{ background: "radial-gradient(closest-side,rgba(229,100,29,0.26),rgba(229,100,29,0))" }}
        />

        <div
          ref={floorRef}
          aria-hidden="true"
          className="absolute left-0 top-0 size-0 will-change-transform"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            ref={gridRef}
            className="absolute -left-[714px] -top-[714px] size-[1428px]"
            style={{
              transform: "translateZ(-1px)",
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.05) 1px,transparent 1px)",
              backgroundSize: "68px 68px",
              backgroundPosition: "-2px -2px",
            }}
          />
          {BLOCKS.map((b) => (
            <div
              key={b.n}
              ref={setBlockRef(b.n, "wrap")}
              className="absolute left-0 top-0 size-16"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                ref={setBlockRef(b.n, "top")}
                className="absolute inset-0 border border-white/[0.08] bg-[#222222]"
              >
                <div
                  ref={setBlockRef(b.n, "topLit")}
                  className="absolute -inset-px opacity-0"
                  style={{
                    background: b.i === 2 ? "#BE571E" : "#5D3621",
                    boxShadow: "0 0 46px rgba(229,100,29,0.4)",
                  }}
                />
              </div>
              <div
                ref={setBlockRef(b.n, "front")}
                className="absolute left-0 top-16 w-16 origin-top border border-white/[0.05] bg-[#181818]"
                style={{ height: b.h }}
              >
                <div
                  ref={setBlockRef(b.n, "frontLit")}
                  className="absolute inset-0 opacity-0"
                  style={{ backgroundColor: "#2C2018", backgroundImage: ORANGE_STRIPES.replace("DEG", "0deg") }}
                />
              </div>
              <div
                ref={setBlockRef(b.n, "right")}
                className="absolute left-16 top-0 h-16 origin-left border border-white/[0.05] bg-[#101010]"
                style={{ width: b.h }}
              >
                <div
                  ref={setBlockRef(b.n, "rightBlue")}
                  className="absolute inset-0 bg-[#1D2932] opacity-0"
                />
                <div
                  ref={setBlockRef(b.n, "rightLit")}
                  className="absolute inset-0 opacity-0"
                  style={{ backgroundImage: ORANGE_STRIPES.replace("DEG", "90deg") }}
                />
              </div>
            </div>
          ))}
        </div>

        <div
          className={`pointer-events-none absolute grid items-center ${
            narrow ? "left-[6%] right-[6%] bottom-[9%]" : "left-[6%] inset-y-0 w-[min(480px,36%)]"
          }`}
        >
          {[
            <>
              <p className={`${label} text-[#8C8C8C]`}>[ 01 THE PROBLEM ]</p>
              <h1 className={heading}>Scattered data. Manual work that doesn&apos;t scale.</h1>
              <p className={body}>
                Information lives in chats, emails and spreadsheets, with no single source of truth.
              </p>
            </>,
            <>
              <p className={`${label} text-brand-blue`}>[ 02 DISCOVERY · 1-2 WEEKS ]</p>
              <h2 className={heading}>We dig for the real problem.</h2>
              <p className={body}>
                We interview your team, map your workflows and find the pain points that matter
                most. Then we design the solution around them.
              </p>
            </>,
            <>
              <p className={`${label} text-[#8C8C8C]`}>[ 03 BUILD · 4 MONTHS ]</p>
              <h2 className={heading}>We build the systems that run your operations.</h2>
              <p className={body}>Built around how your business actually works, not generic software.</p>
            </>,
            <>
              <p className={`${label} text-brand-orange`}>[ 04 ROLLOUT &amp; SUPPORT ]</p>
              <h2 className={heading}>Then we turn the lights on.</h2>
              <p className={body}>
                We launch step by step, train your team, and keep improving as you grow.
              </p>
            </>,
          ].map((content, idx) => (
            <div
              key={idx}
              ref={(el) => {
                captionRefs.current[idx] = el;
              }}
              className="will-change-[opacity,transform]"
              style={{ gridArea: "1 / 1", opacity: idx === 0 ? 1 : 0 }}
            >
              {content}
            </div>
          ))}
        </div>

        <div
          ref={finalRef}
          className="absolute inset-x-[5%] bottom-[8%] text-center opacity-0 will-change-[opacity,transform]"
          style={{ pointerEvents: "none" }}
        >
          <p className="mb-4 font-mono text-[12px] tracking-[0.22em] text-brand-orange">TEHCHOUSE</p>
          <h2 className="mx-auto max-w-[960px] text-[clamp(38px,5.4vw,76px)] font-medium leading-none tracking-[-0.04em] text-white">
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
          ref={hintRef}
          aria-hidden="true"
          className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] text-[#8C8C8C]"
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
                ref={(el) => {
                  railRefs.current[k] = el;
                }}
                data-active={k === 0 ? "" : undefined}
                className="group flex items-center gap-2.5 font-mono text-[11px] text-[#666666] data-[active]:text-brand-orange"
              >
                0{k + 1}
                <div className="h-0.5 w-3 bg-[#333333] group-data-[active]:w-7 group-data-[active]:bg-brand-orange" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
