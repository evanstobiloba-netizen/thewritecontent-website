import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/sites/digiket/page-shell";
import { Reveal } from "@/components/sites/digiket/reveal";

export const metadata: Metadata = {
  title: "Services | The Write Content",
  description: "Content marketing, SEO, social media management, and paid advertising — built as one connected growth system.",
};

const services = [
  { num: "01", title: "Content Marketing", href: "/services/content-marketing", desc: "Strategy-led content that builds authority and drives organic traffic. Blog articles, case studies, whitepapers, and web copy — all written to rank and convert." },
  { num: "02", title: "Search Engine Optimisation", href: "/services/seo", desc: "From keyword research to on-page optimisation, we help your business get found by the right people at the right time." },
  { num: "03", title: "Social Media Management", href: "/services/social-media", desc: "Consistent, strategic social presence across the platforms that matter to your audience. We handle the posting, the community, and the growth." },
  { num: "04", title: "Paid Advertising", href: "/services/paid-advertising", desc: "Targeted campaigns on Meta, Google, and LinkedIn designed to reach your ideal customers and generate qualified leads." },
];

const points = [
  "Show you where your competitors are winning — and where they're losing.",
  "Identify which content opportunities are being missed.",
  "Map a 90-day plan to generate your first attributable pipeline.",
];

export default function ServicesPage() {
  return (
    <PageShell
      eyebrow="Services"
      title="Four services. One integrated growth system."
      description="Content is the engine; everything else amplifies it. Every channel is built to support the others so your marketing compounds over time."
    >
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 border-b border-[#E6E8EE] pb-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0727A3]">What We Do</p>
                <h2 className="mt-5 max-w-[620px] font-[family-name:var(--font-cormorant)] text-[clamp(2.2rem,5vw,3.9rem)] font-bold leading-[0.96] tracking-[-0.02em] text-[#0D0D12]">
                  Services built to work <span className="italic text-[#0727A3]">together.</span>
                </h2>
              </div>
              <p className="max-w-[700px] font-[family-name:var(--font-poppins)] text-[17px] leading-[31px] text-[#4B5563]">
                Most agencies treat marketing as separate channels. We treat it as one connected system. Your business needs a predictable way to turn content into revenue.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 space-y-5">
            {services.map((s, i) => (
              <Reveal key={s.href} delay={i * 70}>
                <Link
                  href={s.href}
                  className="group grid grid-cols-1 gap-6 rounded-[30px] border border-[#E6E8EE] bg-[#F7F8FC] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#0727A3]/18 hover:bg-white hover:shadow-[0_24px_60px_rgba(7,39,163,0.08)] sm:p-8 lg:grid-cols-[120px_minmax(0,0.8fr)_minmax(0,1.2fr)_auto] lg:items-center lg:gap-8"
                >
                  <div className="flex items-center justify-between lg:block">
                    <span className="font-[family-name:var(--font-cormorant)] text-[58px] font-bold leading-none text-[#0727A3]/16 transition-colors duration-300 group-hover:text-[#0727A3]/35">
                      {s.num}
                    </span>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0727A3]/10 bg-white text-[#0727A3] transition-all group-hover:bg-[#0727A3] group-hover:text-white lg:hidden">↗</span>
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0727A3]">Service {s.num}</p>
                    <h2 className="mt-3 font-[family-name:var(--font-poppins)] text-[30px] font-semibold leading-[36px] tracking-[-0.01em] text-[#0D0D12] sm:text-[34px]">{s.title}</h2>
                  </div>
                  <p className="max-w-[620px] font-[family-name:var(--font-poppins)] text-[16px] leading-[30px] text-[#4B5563]">{s.desc}</p>
                  <div className="hidden items-center justify-end lg:flex">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#0727A3]/10 bg-white text-[20px] text-[#0727A3] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#0727A3] group-hover:text-white">↗</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0D0D12] py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.2em] text-[#9FB0FF]">Why it works</p>
                <h2 className="mt-5 font-[family-name:var(--font-cormorant)] text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[0.96] tracking-[-0.02em] text-white">
                  One system. <span className="italic text-[#9FB0FF]">Real momentum.</span>
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  { k: "Content", v: "Builds authority and demand." },
                  { k: "SEO", v: "Captures the right intent." },
                  { k: "Paid Media", v: "Amplifies what works." },
                ].map((item) => (
                  <div key={item.k} className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6">
                    <p className="font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-white">{item.k}</p>
                    <p className="mt-3 font-[family-name:var(--font-poppins)] text-[14px] leading-[24px] text-white/62">{item.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F7F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="overflow-hidden rounded-[36px] bg-white shadow-[0_20px_60px_rgba(13,13,18,0.06)]">
              <div className="grid grid-cols-1 xl:grid-cols-[1.05fr_0.95fr]">
                <div className="p-7 sm:p-10 lg:p-14">
                  <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0727A3]">
                    Free Strategy Call
                  </p>
                  <h2 className="mt-5 max-w-[620px] font-[family-name:var(--font-cormorant)] text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[0.96] tracking-[-0.02em] text-[#0D0D12]">
                    Not sure which combination <span className="italic text-[#0727A3]">you need?</span>
                  </h2>
                  <p className="mt-7 max-w-[560px] font-[family-name:var(--font-poppins)] text-[17px] leading-[31px] text-[#4B5563]">
                    Most brands start with <span className="font-semibold text-[#0D0D12]">content marketing + SEO</span> and
                    add paid amplification as they scale. In your free 30-minute discovery call, we&apos;ll:
                  </p>
                  <div className="mt-10 space-y-5">
                    {points.map((point, i) => (
                      <div key={point} className="flex items-start gap-4 border-t border-[#E6E8EE] pt-5">
                        <span className="font-[family-name:var(--font-cormorant)] text-[28px] font-bold leading-none text-[#0727A3]">0{i + 1}</span>
                        <p className="font-[family-name:var(--font-poppins)] text-[16px] leading-[28px] text-[#4B5563]">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative flex items-end bg-[#0727A3] p-7 sm:p-10 lg:p-14">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.28),transparent_35%),linear-gradient(180deg,rgba(255,255,255,0.06),transparent)]" />
                  <div className="relative">
                    <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.18em] text-white/65">Ready to grow?</p>
                    <h3 className="mt-5 font-[family-name:var(--font-cormorant)] text-[clamp(2.2rem,5vw,3.5rem)] font-bold leading-[0.96] tracking-[-0.02em] text-white">
                      Ready to turn your content into <span className="italic text-[#C8D3FF]">revenue?</span>
                    </h3>
                    <p className="mt-7 max-w-[420px] font-[family-name:var(--font-poppins)] text-[17px] leading-[31px] text-white/76">
                      Book a free 30-minute strategy call and we&apos;ll show you exactly where your biggest growth opportunities are.
                    </p>
                    <Link href="/contact" className="mt-10 inline-flex h-[54px] items-center justify-center rounded-full bg-white px-8 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#0727A3] transition-transform hover:-translate-y-0.5">
                      Book Your Free Strategy Call →
                    </Link>
                    <p className="mt-5 font-[family-name:var(--font-poppins)] text-[13px] text-white/55">Free 30-minute call. No hard sell — just a conversation.</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
