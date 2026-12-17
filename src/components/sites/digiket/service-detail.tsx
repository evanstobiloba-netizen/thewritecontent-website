import Link from "next/link";
import { PageShell } from "./page-shell";
import { Reveal } from "./reveal";

export function ServiceDetail({
  eyebrow,
  title,
  description,
  points,
}: {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
}) {
  return (
    <PageShell eyebrow={eyebrow} title={title} description={description}>
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <div>
                <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0727A3]">What&apos;s included</p>
                <h2 className="mt-5 max-w-[560px] font-[family-name:var(--font-cormorant)] text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1] tracking-[-0.02em] text-[#0D0D12]">
                  Built to support <span className="italic text-[#0727A3]">real growth.</span>
                </h2>
                <p className="mt-6 max-w-[500px] font-[family-name:var(--font-poppins)] text-[17px] leading-[31px] text-[#4B5563]">
                  Every engagement is designed to connect strategy, execution, and measurable outcomes.
                </p>
              </div>
            </Reveal>
            <div className="space-y-5">
              {points.map((point, i) => (
                <Reveal key={point} delay={i * 80}>
                  <div className="flex items-start gap-4 rounded-[20px] border border-[#E6E8EE] bg-[#F7F8FC] p-5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0727A3] font-[family-name:var(--font-poppins)] text-[12px] font-semibold text-white">
                      0{i + 1}
                    </span>
                    <p className="font-[family-name:var(--font-poppins)] text-[16px] leading-[29px] text-[#374151]">{point}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={120}>
            <div className="mt-14 rounded-[28px] bg-[#0D0D12] p-8 sm:p-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.18em] text-[#9FB0FF]">Next step</p>
                <h3 className="mt-3 font-[family-name:var(--font-cormorant)] text-[36px] font-bold leading-[1.05] text-white sm:text-[42px]">Ready to build your growth system?</h3>
              </div>
              <Link href="/contact" className="inline-flex h-[54px] shrink-0 items-center justify-center rounded-full bg-[#0727A3] px-8 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white shadow-[0_14px_40px_rgba(7,39,163,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#10269D]">
                Book Your Free Strategy Call
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
