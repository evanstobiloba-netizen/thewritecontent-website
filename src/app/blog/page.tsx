import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/sites/digiket/page-shell";
import { Reveal } from "@/components/sites/digiket/reveal";

export const metadata: Metadata = { title: "Blog | The Write Content" };

export default function BlogPage() {
  return (
    <PageShell
      eyebrow="Blog"
      title="Insights on content, SEO, and growth."
      description="Practical ideas to help ambitious small businesses turn marketing into a predictable revenue system."
    >
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="rounded-[28px] border border-[#E6E8EE] bg-[#F7F8FC] p-8 sm:p-12">
              <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.16em] text-[#0727A3]">Coming soon</p>
              <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-[clamp(2rem,5vw,3.2rem)] font-bold leading-[1.1] text-[#0D0D12]">
                New articles are on the way.
              </h2>
              <p className="mt-4 max-w-[680px] font-[family-name:var(--font-poppins)] text-[16px] leading-[29px] text-[#4B5563]">
                We&apos;re publishing practical resources on content marketing, SEO, paid advertising, and social media strategy. In the meantime, book a free strategy call and we&apos;ll map your growth opportunities.
              </p>
              <Link href="/contact" className="mt-8 inline-flex h-[54px] items-center justify-center rounded-full bg-[#0727A3] px-8 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white shadow-[0_14px_40px_rgba(7,39,163,0.25)] transition-all hover:-translate-y-0.5 hover:bg-[#10269D]">
                Book a Free Strategy Call
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
