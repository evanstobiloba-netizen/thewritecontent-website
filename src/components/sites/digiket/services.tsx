import Link from "next/link";
import { Reveal } from "./reveal";

const services = [
  {
    num: "01",
    title: "Content Marketing",
    description: "Strategy-led content that builds authority and drives organic traffic. Blog articles, case studies, whitepapers, and web copy — all written to rank and convert.",
    href: "/services/content-marketing",
  },
  {
    num: "02",
    title: "Search Engine Optimisation",
    description: "From keyword research to on-page optimisation, we help your business get found by the right people at the right time.",
    href: "/services/seo",
  },
  {
    num: "03",
    title: "Social Media Management",
    description: "Consistent, strategic social presence across the platforms that matter to your audience. We handle the posting, the community, and the growth.",
    href: "/services/social-media",
  },
  {
    num: "04",
    title: "Paid Advertising",
    description: "Targeted campaigns on Meta, Google, and LinkedIn designed to reach your ideal customers and generate qualified leads.",
    href: "/services/paid-advertising",
  },
];

export function Services() {
  return (
    <section className="bg-white py-24 max-[767px]:py-16">
      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 border-b border-[#E8E8EC] pb-10 lg:grid-cols-2 lg:gap-10 lg:pb-12">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0727A3]">
                What We Do
              </p>
              <h2 className="mt-5 max-w-[620px] font-[family-name:var(--font-cormorant)] text-[60px] font-bold leading-[0.98] tracking-[-0.02em] text-[#0D0D12] max-[767px]:text-[42px]">
                Four services. <span className="italic text-[#0727A3]">One integrated</span> system.
              </h2>
            </div>
            <div className="flex items-end">
              <p className="max-w-[560px] font-[family-name:var(--font-poppins)] text-[18px] leading-[32px] text-[#4B5563]">
                Content is the engine; everything else amplifies it. Every channel is built to support the others — so your
                content keeps attracting traffic, generating leads, and supporting revenue long after it&apos;s published.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-0">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <Link
                href={s.href}
                className="group grid grid-cols-[90px_minmax(0,0.9fr)_minmax(0,1.1fr)_110px] items-start gap-6 border-b border-[#E8E8EC] py-8 transition-colors hover:bg-[#F4F3F0]/70 md:py-10 max-[980px]:grid-cols-1 max-[980px]:gap-3"
              >
                <span className="font-[family-name:var(--font-cormorant)] text-[32px] font-bold leading-none text-[#0727A3]/30 transition-colors group-hover:text-[#0727A3]">
                  {s.num}
                </span>
                <h3 className="font-[family-name:var(--font-poppins)] text-[24px] font-semibold leading-[32px] tracking-[-0.01em] text-[#0D0D12] sm:text-[28px] sm:leading-[34px]">
                  {s.title}
                </h3>
                <p className="max-w-[620px] font-[family-name:var(--font-poppins)] text-[16px] leading-[30px] text-[#4B5563]">
                  {s.description}
                </p>
                <div className="flex items-center justify-start gap-2 font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#0727A3] lg:justify-end">
                  <span>Learn more</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-2">→</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
