import Image from "next/image";

const brands = [
  { name: "Amazon",    src: "/companies/amazon.png",    w: 1133, h: 343, cls: "h-6" },
  { name: "Meta",      src: "/companies/meta.png",      w: 1218, h: 250, cls: "h-6" },
  { name: "Speechify", src: "/companies/speechify.png", w: 1926, h: 326, cls: "h-6" },
  { name: "Grab",      src: "/companies/grab.png",      w: 783,  h: 278, cls: "h-6" },
  { name: "Gojek",     src: "/companies/gojek.png",     w: 989,  h: 283, cls: "h-6" },
  { name: "Xendit",    src: "/companies/xendit.png",    w: 1000, h: 431, cls: "h-10" },
];

export function BrandLogos() {
  return (
    <section className="border-y border-border">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-12">
        <p className="text-center text-[11px] font-semibold tracking-[0.1em] uppercase text-faint mb-10">
          Backed by Indonesian World-class Engineers
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
          {brands.map(({ name, src, w, h, cls }) => (
            <div key={name} className="opacity-50 hover:opacity-80 transition-opacity duration-200">
              <Image
                src={src}
                alt={name}
                width={w}
                height={h}
                className={`${cls} w-auto`}
              />
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-faint mt-10 max-w-sm mx-auto leading-relaxed">
          Our foundation was shaped in the world&apos;s top tech environments, but our vision goes beyond them.
        </p>
      </div>
    </section>
  );
}
