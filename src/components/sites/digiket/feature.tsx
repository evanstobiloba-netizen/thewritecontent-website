import { Reveal } from "./reveal";

const points = [
  {
    num: "01",
    title: "You're publishing content but not closing deals with it.",
    text: "Without a revenue-focused keyword strategy, your content ranks but doesn't convert. The right content should attract the right people and move them closer to a decision.",
  },
  {
    num: "02",
    title: "Your paid spend is growing faster than your pipeline.",
    text: "Paid advertising can accelerate growth, but without valuable content working behind the scenes, every new lead becomes more expensive to acquire.",
  },
];

export function Feature() {
  return (
    <section className="bg-[#F4F3F0] py-24 max-[767px]:py-16">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-[0.95fr_1.05fr] gap-14 px-6 sm:px-10 max-[980px]:grid-cols-1">
        <Reveal>
          <div className="sticky top-28 max-[980px]:static">
            <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0727A3]">
              Why it&apos;s not working
            </p>
            <h2 className="mt-5 max-w-[560px] font-[family-name:var(--font-cormorant)] text-[62px] font-bold leading-[0.96] tracking-[-0.02em] text-[#0D0D12] max-[767px]:text-[42px]">
              Your marketing isn&apos;t broken.{" "}
              <span className="italic text-[#0727A3]">It&apos;s just not connected.</span>
            </h2>
            <p className="mt-8 max-w-[500px] font-[family-name:var(--font-poppins)] text-[18px] leading-[32px] text-[#4B5563]">
              Most agencies treat marketing as separate channels. We treat it as one connected system. Your business
              needs a predictable way to turn content into revenue.
            </p>
            <div className="mt-10 rounded-[24px] bg-[#0D0D12] p-8 text-white">
              <p className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.18em] text-[#9FB0FF]">The real issue</p>
              <p className="mt-4 font-[family-name:var(--font-cormorant)] text-[38px] font-bold leading-[1.05] max-[767px]:text-[30px]">
                Marketing channels without a system don&apos;t compound.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="space-y-6">
          {points.map((point, i) => (
            <Reveal key={point.title} delay={i * 120}>
              <div className="group rounded-[28px] border border-[#DDE1EA] bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#0727A3]/20 hover:shadow-[0_20px_50px_rgba(7,39,163,0.08)] sm:p-10">
                <div className="flex items-start justify-between gap-6">
                  <span className="inline-flex rounded-full bg-[#0727A3]/[0.07] px-4 py-2 font-[family-name:var(--font-poppins)] text-[12px] font-semibold tracking-[0.14em] text-[#0727A3]">
                    {point.num}
                  </span>
                  <span className="font-[family-name:var(--font-cormorant)] text-[56px] font-bold leading-none text-[#0727A3]/10 transition-colors group-hover:text-[#0727A3]/20">
                    {point.num}
                  </span>
                </div>
                <h3 className="mt-8 max-w-[520px] font-[family-name:var(--font-poppins)] text-[28px] font-semibold leading-[38px] tracking-[-0.01em] text-[#0D0D12] max-[767px]:text-[24px] max-[767px]:leading-[34px]">
                  {point.title}
                </h3>
                <p className="mt-5 max-w-[560px] font-[family-name:var(--font-poppins)] text-[16px] leading-[30px] text-[#4B5563]">
                  {point.text}
                </p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={240}>
            <div className="rounded-[28px] bg-[#0727A3] p-8 text-white sm:p-10">
              <p className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.18em] text-white/60">What you need instead</p>
              <p className="mt-4 max-w-[520px] font-[family-name:var(--font-cormorant)] text-[40px] font-bold leading-[1.05] max-[767px]:text-[32px]">
                A predictable way to turn content into revenue.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
