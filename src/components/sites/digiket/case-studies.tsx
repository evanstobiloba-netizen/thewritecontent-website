import { Reveal } from "./reveal";

const steps = [
  {
    number: "01",
    label: "Foundation",
    title: "Strategy & Discovery",
    description:
      "We learn about your business, goals, audience, and current marketing performance — so everything we build is grounded in your reality, not a template.",
  },
  {
    number: "02",
    label: "Blueprint",
    title: "Build the Growth System",
    description:
      "We create a tailored strategy connecting content, SEO, social media, paid advertising, and measurement into one engine that works together.",
  },
  {
    number: "03",
    label: "Execution",
    title: "Execute & Optimise",
    description:
      "We launch, monitor performance, and continuously improve results based on real data — not guesswork.",
  },
  {
    number: "04",
    label: "Momentum",
    title: "Scale What Works",
    description:
      "As performance improves, we double down on the channels, campaigns, and content generating the strongest return.",
  },
];

export function CaseStudies() {
  return (
    <section className="bg-[#0D0D12] py-24 max-[767px]:py-16" id="how-it-works">
      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 lg:grid-cols-[1fr_0.9fr] lg:gap-10 lg:pb-12">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.2em] text-[#9FB0FF]">
                How It Works
              </p>
              <h2 className="mt-5 max-w-[760px] font-[family-name:var(--font-cormorant)] text-[60px] font-bold leading-[0.96] tracking-[-0.02em] text-white max-[767px]:text-[42px]">
                How we help brands like yours hit <span className="italic text-[#9FB0FF]">revenue goals.</span>
              </h2>
            </div>
            <div className="flex items-end">
              <p className="max-w-[520px] font-[family-name:var(--font-poppins)] text-[18px] leading-[32px] text-white/62">
                &ldquo;Most agencies hand you services. We build you a system.&rdquo; Four steps. One connected system —
                from the first call to compounding growth.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-0 border-l border-white/10 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 100} className="h-full">
              <div className="group h-full border-r border-b border-white/10 p-8 transition-colors duration-300 hover:bg-white/[0.03] max-[767px]:p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-[family-name:var(--font-cormorant)] text-[52px] font-bold leading-none text-[#9FB0FF]/35">
                    {step.number}
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1 font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                    {step.label}
                  </span>
                </div>
                <div className="mt-16 h-px w-10 bg-[#0727A3] transition-all duration-300 group-hover:w-20" />
                <h3 className="mt-6 font-[family-name:var(--font-poppins)] text-[28px] font-semibold leading-[34px] tracking-[-0.01em] text-white max-[767px]:text-[24px]">
                  {step.title}
                </h3>
                <p className="mt-4 font-[family-name:var(--font-poppins)] text-[15px] leading-[28px] text-white/60">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
