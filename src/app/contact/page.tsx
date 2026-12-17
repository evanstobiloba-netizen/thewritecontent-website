import type { Metadata } from "next";
import { ContactForm } from "@/components/sites/digiket/contact-form";
import { PageShell } from "@/components/sites/digiket/page-shell";
import { Reveal } from "@/components/sites/digiket/reveal";

export const metadata: Metadata = { title: "Contact | The Write Content" };

const points = [
  {
    label: "What to expect",
    text: "a 30-minute conversation focused on your goals, current marketing, and the biggest growth opportunities.",
  },
  {
    label: "Best for",
    text: "ambitious small businesses that want a predictable pipeline from content, SEO, and paid media.",
  },
  {
    label: "Outcome",
    text: "a clear 90-day plan to generate your first attributable pipeline.",
  },
];

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Ready to turn your content into revenue?"
      description="Book a free 30-minute strategy call. We'll show you exactly where your biggest growth opportunities are — no hard sell, just a conversation."
    >
      <section className="relative overflow-hidden bg-[#F7F8FC] py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-[-80px] top-10 h-72 w-72 rounded-full bg-[#0727A3]/10 blur-[100px]" />
          <div className="absolute left-[8%] top-16 h-3 w-3 rotate-12 rounded-[2px] bg-[#0727A3]/50" />
          <div className="absolute left-[18%] bottom-20 h-2.5 w-2.5 rounded-full bg-[#9FB0FF]" />
          <div className="absolute right-[12%] top-24 h-4 w-1.5 -rotate-[20deg] rounded-full bg-[#FF8FB1]/70" />
          <div className="absolute right-[22%] bottom-16 h-3 w-3 rotate-45 rounded-[2px] bg-[#F7C66A]/80" />
        </div>

        <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:px-10">
          <Reveal>
            <div className="h-full rounded-[32px] border border-[#0727A3]/10 bg-white p-7 shadow-[0_20px_60px_rgba(13,13,18,0.05)] sm:p-10">
              <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0727A3]">Let&apos;s talk</p>
              <h2 className="mt-5 font-[family-name:var(--font-cormorant)] text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[0.98] tracking-[-0.02em] text-[#0D0D12]">
                Book your free <span className="italic text-[#0727A3]">strategy call.</span>
              </h2>

              <div className="mt-10 space-y-5">
                {points.map((point, i) => (
                  <div key={point.label} className="flex gap-4 rounded-[20px] bg-[#F7F8FC] p-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0727A3] font-[family-name:var(--font-poppins)] text-[12px] font-semibold text-white">
                      0{i + 1}
                    </span>
                    <p className="font-[family-name:var(--font-poppins)] text-[15px] leading-[28px] text-[#4B5563] sm:text-[16px] sm:leading-[29px]">
                      <span className="font-semibold text-[#0D0D12]">{point.label}:</span> {point.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-[24px] bg-[#0D0D12] p-7 text-white">
                <p className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.18em] text-[#9FB0FF]">The Write Content</p>
                <p className="mt-3 font-[family-name:var(--font-cormorant)] text-[34px] font-bold leading-[1.05] sm:text-[40px]">
                  One connected system for predictable growth.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {["Content Marketing", "SEO", "Paid Advertising", "Social Media"].map((tag) => (
                    <span key={tag} className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 font-[family-name:var(--font-poppins)] text-[12px] text-white/75">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-[32px] border border-[#0727A3]/10 bg-white p-2 shadow-[0_20px_60px_rgba(13,13,18,0.05)] sm:p-3">
              <div className="rounded-[26px] bg-[#F7F8FC] p-5 sm:p-8">
                <div className="mb-8 flex items-start justify-between gap-4 border-b border-[#DDE2EC] pb-6">
                  <div>
                    <p className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.18em] text-[#0727A3]">Strategy Call Request</p>
                    <p className="mt-2 font-[family-name:var(--font-poppins)] text-[14px] leading-[24px] text-[#4B5563]">Tell us about your business and goals.</p>
                  </div>
                  <span className="hidden rounded-full bg-[#0727A3]/[0.08] px-4 py-2 font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0727A3] sm:inline-flex">30 min</span>
                </div>
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
