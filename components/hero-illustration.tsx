export function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[520px]">
      {/* Blue glow behind the window */}
      <div
        className="absolute inset-0 z-0 blur-[80px] opacity-25 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, #289acc 0%, transparent 70%)",
        }}
      />

      <svg
        viewBox="0 0 480 310"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full drop-shadow-2xl"
        aria-hidden="true"
      >
        {/* Browser frame */}
        <rect x="0.5" y="0.5" width="479" height="309" rx="6" stroke="#272727" fill="#0a0a0a" />

        {/* Browser header */}
        <rect x="0" y="0" width="480" height="34" rx="6" fill="#111111" />
        <rect x="0" y="28" width="480" height="6" fill="#111111" />

        {/* Traffic dots */}
        <circle cx="18" cy="17" r="4.5" fill="#2a2a2a" />
        <circle cx="32" cy="17" r="4.5" fill="#2a2a2a" />
        <circle cx="46" cy="17" r="4.5" fill="#2a2a2a" />

        {/* URL bar */}
        <rect x="70" y="10" width="200" height="14" rx="3" fill="#1a1a1a" />
        <rect x="78" y="15" width="80" height="4" rx="1" fill="#2d2d2d" />

        {/* Sidebar */}
        <rect x="0" y="34" width="80" height="276" fill="#0d0d0d" />
        <rect x="80" y="34" width="1" height="276" fill="#1a1a1a" />

        {/* Sidebar nav items */}
        <rect x="12" y="50" width="56" height="6" rx="1" fill="#1e1e1e" />
        <rect x="12" y="66" width="46" height="6" rx="1" fill="#e5641d" opacity="0.7" />
        <rect x="12" y="82" width="52" height="6" rx="1" fill="#1e1e1e" />
        <rect x="12" y="98" width="42" height="6" rx="1" fill="#1e1e1e" />
        <rect x="12" y="114" width="50" height="6" rx="1" fill="#1e1e1e" />

        {/* Sidebar avatar row */}
        <circle cx="22" cy="292" r="9" fill="#1e1e1e" />
        <rect x="36" y="288" width="30" height="5" rx="1" fill="#1e1e1e" />
        <rect x="36" y="296" width="22" height="4" rx="1" fill="#2a2a2a" />

        {/* ── Main content ── */}

        {/* Top action row */}
        <rect x="96" y="44" width="100" height="8" rx="1" fill="#1e1e1e" />
        <rect x="388" y="42" width="76" height="12" rx="2" fill="#e5641d" opacity="0.85" />

        {/* ── Stats cards ── */}
        {/* Card 1 — orange accent */}
        <rect x="96" y="66" width="116" height="62" rx="3" stroke="#1e1e1e" fill="#0d0d0d" />
        <rect x="106" y="76" width="28" height="4" rx="1" fill="#e5641d" opacity="0.55" />
        <rect x="106" y="86" width="60" height="10" rx="1" fill="#ffffff" opacity="0.85" />
        <rect x="106" y="102" width="36" height="4" rx="1" fill="#2a2a2a" />
        <rect x="148" y="102" width="20" height="4" rx="1" fill="#289acc" opacity="0.6" />

        {/* Card 2 */}
        <rect x="218" y="66" width="116" height="62" rx="3" stroke="#1e1e1e" fill="#0d0d0d" />
        <rect x="228" y="76" width="28" height="4" rx="1" fill="#2a2a2a" />
        <rect x="228" y="86" width="52" height="10" rx="1" fill="#ffffff" opacity="0.5" />
        <rect x="228" y="102" width="32" height="4" rx="1" fill="#2a2a2a" />

        {/* Card 3 */}
        <rect x="340" y="66" width="124" height="62" rx="3" stroke="#1e1e1e" fill="#0d0d0d" />
        <rect x="350" y="76" width="28" height="4" rx="1" fill="#2a2a2a" />
        <rect x="350" y="86" width="46" height="10" rx="1" fill="#ffffff" opacity="0.5" />
        <rect x="350" y="102" width="38" height="4" rx="1" fill="#2a2a2a" />

        {/* ── Chart panel ── */}
        <rect x="96" y="140" width="238" height="108" rx="3" stroke="#1e1e1e" fill="#0d0d0d" />
        <rect x="106" y="150" width="55" height="5" rx="1" fill="#2a2a2a" />

        {/* Chart bars */}
        <rect x="112" y="205" width="12" height="30" rx="1" fill="#1e1e1e" />
        <rect x="130" y="193" width="12" height="42" rx="1" fill="#1e1e1e" />
        <rect x="148" y="199" width="12" height="36" rx="1" fill="#1e1e1e" />
        <rect x="166" y="182" width="12" height="53" rx="1" fill="#e5641d" opacity="0.75" />
        <rect x="184" y="191" width="12" height="44" rx="1" fill="#1e1e1e" />
        <rect x="202" y="186" width="12" height="49" rx="1" fill="#1e1e1e" />
        <rect x="220" y="178" width="12" height="57" rx="1" fill="#289acc" opacity="0.45" />
        <rect x="238" y="183" width="12" height="52" rx="1" fill="#1e1e1e" />
        <rect x="256" y="195" width="12" height="40" rx="1" fill="#1e1e1e" />
        <rect x="274" y="175" width="12" height="60" rx="1" fill="#e5641d" opacity="0.4" />
        {/* Chart baseline */}
        <line x1="106" y1="235" x2="322" y2="235" stroke="#1e1e1e" strokeWidth="1" />

        {/* ── Right mini panel ── */}
        <rect x="340" y="140" width="124" height="108" rx="3" stroke="#1e1e1e" fill="#0d0d0d" />
        <rect x="350" y="150" width="45" height="5" rx="1" fill="#2a2a2a" />

        {/* Donut ring */}
        <circle cx="402" cy="202" r="26" stroke="#1e1e1e" strokeWidth="10" />
        <circle
          cx="402" cy="202" r="26"
          stroke="#e5641d"
          strokeWidth="10"
          strokeDasharray="57 107"
          strokeDashoffset="25"
          opacity="0.8"
        />
        <circle
          cx="402" cy="202" r="26"
          stroke="#289acc"
          strokeWidth="10"
          strokeDasharray="28 136"
          strokeDashoffset="-32"
          opacity="0.4"
        />

        {/* ── Table panel ── */}
        <rect x="96" y="260" width="368" height="54" rx="3" stroke="#1e1e1e" fill="#0d0d0d" />

        {/* Table header labels */}
        <rect x="106" y="270" width="44" height="4" rx="1" fill="#2a2a2a" />
        <rect x="240" y="270" width="36" height="4" rx="1" fill="#2a2a2a" />
        <rect x="382" y="270" width="44" height="4" rx="1" fill="#2a2a2a" />
        <line x1="96" y1="279" x2="464" y2="279" stroke="#1a1a1a" strokeWidth="1" />

        {/* Row 1 */}
        <circle cx="113" cy="293" r="5" fill="#1e1e1e" />
        <rect x="124" y="290" width="64" height="5" rx="1" fill="#1e1e1e" />
        <rect x="240" y="290" width="36" height="5" rx="1" fill="#1e1e1e" />
        <rect x="376" y="288" width="48" height="9" rx="2" fill="#e5641d" opacity="0.15" />
        <rect x="380" y="290" width="28" height="5" rx="1" fill="#e5641d" opacity="0.65" />

        {/* Row 2 */}
        <circle cx="113" cy="305" r="5" fill="#1e1e1e" />
        <rect x="124" y="302" width="48" height="5" rx="1" fill="#1e1e1e" />
        <rect x="240" y="302" width="28" height="5" rx="1" fill="#1e1e1e" />
        <rect x="376" y="300" width="48" height="9" rx="2" fill="#289acc" opacity="0.1" />
        <rect x="380" y="302" width="20" height="5" rx="1" fill="#289acc" opacity="0.5" />
      </svg>
    </div>
  );
}
