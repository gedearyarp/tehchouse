import Link from "next/link";
import { navLinks } from "@/lib/links";

export function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <p
          className="text-white font-extrabold text-base tracking-tight"
          style={{ fontFamily: "var(--font-archivo)" }}
        >
          TehcHouse
        </p>

        <nav className="flex flex-wrap gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-faint hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-xs text-[#444444]">
          © {new Date().getFullYear()} TehcHouse
        </p>
      </div>
    </footer>
  );
}
