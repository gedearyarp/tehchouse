import type { Metadata } from "next";
import { Archivo, DM_Sans } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "TehcHouse | Systems That Run Your Operations",
  description:
    "We build the systems that run your operations: custom operational systems, real-time dashboards, and automations built around how your business actually works.",
  openGraph: {
    title: "TehcHouse | Systems That Run Your Operations",
    description:
      "Custom operational systems, real-time dashboards, and automations built around how your business actually works.",
    url: "https://tehchouse.com",
    siteName: "TehcHouse",
    images: [
      {
        url: "https://tehchouse.com/og.png",
        width: 1200,
        height: 630,
        alt: "TehcHouse | Systems That Run Your Operations",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TehcHouse | Systems That Run Your Operations",
    description: "Custom operational systems, real-time dashboards, and automations built around how your business actually works.",
    images: ["https://tehchouse.com/og.png"],
  },
  metadataBase: new URL("https://tehchouse.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${dmSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0D0D0D] text-white overflow-x-hidden">
        {/* Grain texture — inline SVG so feTurbulence filter actually renders (CSS bg-image sandboxes it) */}
        <svg
          className="pointer-events-none fixed inset-0 z-0 w-full h-full"
          style={{ opacity: 0.18, mixBlendMode: "screen" }}
          aria-hidden="true"
        >
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.80" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
        {/* Blue spotlight — top-center */}
        <div
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(40,154,204,0.22) 0%, transparent 70%)",
          }}
        />
        {/* Orange warmth — bottom */}
        <div
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 110%, rgba(229,100,45,0.15) 0%, transparent 65%)",
          }}
        />
        {/* Page content */}
        <div className="relative z-10 flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
