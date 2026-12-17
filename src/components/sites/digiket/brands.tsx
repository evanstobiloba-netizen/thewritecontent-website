"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const brands = [
  { src: "/sites/digiket/twc/client-1.jpg", alt: "Evolution Marketing & Communications" },
  { src: "/sites/digiket/twc/client-3.jpg", alt: "Cloudilax Solutions" },
  { src: "/sites/digiket/twc/client-5.jpg", alt: "Lawhive" },
  { src: "/sites/digiket/twc/client-6.jpg", alt: "LawnStarter" },
  { src: "/sites/digiket/twc/client-7.jpg", alt: "HG" },
  { src: "/sites/digiket/twc/client-9.jpg", alt: "Find My Profession" },
];

export function Brands() {
  const loop = [...brands, ...brands, ...brands];
  const ref = useRef<HTMLDivElement | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShow(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="overflow-hidden bg-[#F4F3F0] py-14">
      <div ref={ref} className="mx-auto w-full max-w-[1400px] px-6 sm:px-10">
        <div className="flex justify-center" style={{ opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(20px)", transition: "opacity .7s cubic-bezier(0.22,1,0.36,1), transform .7s cubic-bezier(0.22,1,0.36,1)" }}>
          <p className="relative inline-block px-6 py-2 text-center font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.18em] text-[#6B7280]">
            <span className="relative z-10">Trusted by real businesses. Real results.</span>
            <svg
              className="pointer-events-none absolute left-1/2 top-1/2 h-[calc(100%+22px)] w-[calc(100%+24px)] -translate-x-1/2 -translate-y-1/2"
              viewBox="0 0 520 90"
              fill="none"
              aria-hidden="true"
              preserveAspectRatio="none"
            >
              <ellipse
                cx="260"
                cy="45"
                rx="246"
                ry="34"
                stroke="#0727A3"
                strokeWidth="3"
                strokeLinecap="round"
                style={{
                  strokeDasharray: 620,
                  strokeDashoffset: show ? 0 : 620,
                  opacity: show ? 1 : 0.2,
                  transition: "stroke-dashoffset 1.4s cubic-bezier(0.22,1,0.36,1) .25s, opacity .3s ease .2s",
                }}
              />
            </svg>
          </p>
        </div>
      </div>
      <div className="relative mt-10 flex justify-center">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#F4F3F0] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#F4F3F0] to-transparent" />
        <div className="flex w-full items-center">
          <div className="mx-auto flex animate-marquee items-center gap-16 px-8">
            {loop.map((b, i) => (
              <div key={`${b.src}-${i}`} className="flex shrink-0 items-center justify-center">
                <Image
                  src={b.src}
                  alt={b.alt}
                  width={180}
                  height={72}
                  className="h-14 w-auto object-contain sm:h-16"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
