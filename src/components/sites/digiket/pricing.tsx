import Link from "next/link";
import { Reveal } from "./reveal";

const points = [
  "Show you where your competitors are winning — and where they're losing.",
  "Identify which content opportunities are being missed.",
  "Map a 90-day plan to generate your first attributable pipeline.",
];

export function Pricing() {
  return (
    <section className="bg-[#F4F3F0] py-24 max-[767px]:py-16" id="contact-cta">
      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10">
        <Reveal>
          <div className="overflow-hidden rounded-[36px] bg-[#0D0D12]">
            <div className="grid grid-cols-1 xl:grid-cols-[1.05fr_0.95fr]">
              <div className="p-7 sm:p-10 lg:p-14">
                <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.2em] text-[#9FB0FF]">
                  Free Strategy Call
                </p>
                <h2 className="mt-5 max-w-[620px] font-[family-name:var(--font-cormorant)] text-[60px] font-bold leading-[0.96] tracking-[-0.02em] text-white max-[767px]:text-[42px]">
                  Not sure which combination <span className="italic text-[#9FB0FF]">you need?</span>
                </h2>
                <p className="mt-7 max-w-[560px] font-[family-name:var(--font-poppins)] text-[18px] leading-[32px] text-white/68">
                  Most brands start with <span className="font-semibold text-white">content marketing + SEO</span> and
                  add paid amplification as they scale. In your free 30-minute discovery call, we&apos;ll:
                </p>
                <div className="mt-10 space-y-5">
                  {points.map((point, i) => (
                    <div key={point} className="flex items-start gap-4 border-t border-white/10 pt-5">
                      <span className="font-[family-name:var(--font-cormorant)] text-[28px] font-bold leading-none text-[#9FB0FF]">0{i + 1}</span>
                      <p className="font-[family-name:var(--font-poppins)] text-[16px] leading-[28px] text-white/75">{point}</p>
                    </div>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="mt-10 inline-flex h-[56px] items-center justify-center rounded-full bg-[#0727A3] px-8 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white shadow-[0_14px_40px_rgba(7,39,163,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#10269D]"
                >
                  Book Your Competitive Audit (30 min) →
                </Link>
              </div>

              <div className="relative flex items-end bg-[#0727A3] p-7 sm:p-10 lg:p-14">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.28),transparent_35%),linear-gradient(180deg,rgba(255,255,255,0.06),transparent)]" />
                <div className="relative">
                  <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.18em] text-white/65">
                    Ready to grow?
                  </p>
                  <h3 className="mt-5 font-[family-name:var(--font-cormorant)] text-[56px] font-bold leading-[0.96] tracking-[-0.02em] text-white max-[767px]:text-[40px]">
                    Ready to turn your content into <span className="italic text-[#C8D3FF]">revenue?</span>
                  </h3>
                  <p className="mt-7 max-w-[420px] font-[family-name:var(--font-poppins)] text-[17px] leading-[31px] text-white/76">
                    Book a free 30-minute strategy call and we&apos;ll show you exactly where your biggest growth opportunities are.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-10 inline-flex h-[54px] items-center justify-center rounded-full bg-white px-8 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#0727A3] transition-transform hover:-translate-y-0.5"
                  >
                    Book Your Free Strategy Call →
                  </Link>
                  <p className="mt-5 font-[family-name:var(--font-poppins)] text-[13px] text-white/55">
                    Free 30-minute call. No hard sell — just a conversation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
