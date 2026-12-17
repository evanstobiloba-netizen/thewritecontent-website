import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/sites/digiket/page-shell";
import { Reveal } from "@/components/sites/digiket/reveal";

export const metadata: Metadata = {
  title: "About Us | The Write Content",
  description: "Learn about The Write Content — a growth marketing partner for ambitious small businesses.",
};

const values = [
  { title: "Strategy before execution", text: "Everything we build is grounded in your business goals, audience, and current performance — not a template." },
  { title: "One connected system", text: "We connect content, SEO, social, and paid media so every channel supports the others." },
  { title: "Revenue over vanity metrics", text: "We focus on qualified pipeline and attributable growth, not just traffic and impressions." },
];

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About Us"
      title="A growth partner built for small businesses that want predictable revenue."
      description="The Write Content partners with ambitious small businesses to turn content into a predictable, qualified pipeline — through content marketing, SEO, paid amplification, and execution."
    >
      <section className="relative overflow-hidden bg-[#F7F8FC] py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-60px] top-16 h-64 w-64 rounded-full bg-[#0727A3]/8 blur-[90px]" />
          <div className="absolute right-[10%] top-14 h-3 w-3 rotate-12 rounded-[2px] bg-[#0727A3]/45" />
          <div className="absolute right-[18%] bottom-20 h-2.5 w-2.5 rounded-full bg-[#9FB0FF]" />
        </div>
        <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-10">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0727A3]">Our approach</p>
              <h2 className="mt-5 max-w-[560px] font-[family-name:var(--font-cormorant)] text-[clamp(2.2rem,5vw,3.9rem)] font-bold leading-[0.98] tracking-[-0.02em] text-[#0D0D12]">
                Most agencies hand you services. <span className="italic text-[#0727A3]">We build you a system.</span>
              </h2>
              <div className="mt-10 rounded-[28px] bg-[#0D0D12] p-8 text-white sm:p-10">
                <p className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.18em] text-[#9FB0FF]">The Write Content</p>
                <p className="mt-4 font-[family-name:var(--font-cormorant)] text-[36px] font-bold leading-[1.06] sm:text-[42px]">
                  Strategy, execution, and measurement — connected.
                </p>
                <Link href="/contact" className="mt-8 inline-flex h-[52px] items-center justify-center rounded-full bg-[#0727A3] px-7 font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#10269D]">
                  Book a Free Strategy Call
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="space-y-5">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="group rounded-[28px] border border-[#E6E8EE] bg-white p-7 shadow-[0_10px_30px_rgba(13,13,18,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0727A3]/20 hover:shadow-[0_20px_50px_rgba(7,39,163,0.08)] sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0727A3]/[0.08] font-[family-name:var(--font-poppins)] text-[13px] font-semibold text-[#0727A3]">
                      0{i + 1}
                    </span>
                    <span className="font-[family-name:var(--font-cormorant)] text-[52px] font-bold leading-none text-[#0727A3]/10 transition-colors group-hover:text-[#0727A3]/18">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 font-[family-name:var(--font-poppins)] text-[26px] font-semibold leading-[34px] tracking-[-0.01em] text-[#0D0D12]">{v.title}</h3>
                  <p className="mt-3 max-w-[560px] font-[family-name:var(--font-poppins)] text-[16px] leading-[30px] text-[#4B5563]">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
