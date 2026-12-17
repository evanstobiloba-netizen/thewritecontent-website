import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./reveal";

const highlights = [
  {
    tag: "Content Marketing",
    title: "Turn content into a pipeline, not just posts.",
    text: "Strategy-led content that attracts the right audience and moves them toward a decision.",
    image: "/sites/digiket/images/Y1dUMQSt2LjbjGAdmMsAIiRaIw8.jpg",
  },
  {
    tag: "SEO",
    title: "Get found by buyers, not just browsers.",
    text: "Keyword and on-page optimisation built around search intent that converts.",
    image: "/sites/digiket/images/OYsOTzdfdbBueMoCEpLadRHzAu0.jpg",
  },
  {
    tag: "Paid Advertising",
    title: "Amplify what already works.",
    text: "Targeted campaigns on Meta, Google, and LinkedIn that support a real growth system.",
    image: "/sites/digiket/images/LjxwKgSZxwdo0PVmviZJIg5Dk.jpg",
  },
];

export function Blog() {
  return (
    <section className="bg-white py-24 max-[767px]:py-16">
      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 border-b border-[#E8E8EC] pb-10 md:flex-row md:items-end">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0727A3]">
                Insights &amp; Resources
              </p>
              <h2 className="mt-5 max-w-[760px] font-[family-name:var(--font-cormorant)] text-[60px] font-bold leading-[0.96] tracking-[-0.02em] text-[#0D0D12] max-[767px]:text-[42px]">
                Built for growth that <span className="italic text-[#0727A3]">compounds.</span>
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex h-[52px] shrink-0 items-center justify-center rounded-full border border-[#0727A3] px-7 font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#0727A3] transition-colors hover:bg-[#0727A3] hover:text-white"
            >
              Visit the Blog
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {highlights.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <Link href="/blog" className="group block">
                <div className="relative h-[260px] sm:h-[320px] w-full overflow-hidden rounded-[24px] bg-[#F3F4F6]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 980px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D12]/55 via-[#0D0D12]/0 to-transparent" />
                  <div className="absolute left-5 top-5 rounded-full bg-white/92 px-4 py-2 font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0727A3] backdrop-blur-sm">
                    {item.tag}
                  </div>
                </div>
                <div className="pt-6">
                  <h3 className="max-w-[380px] font-[family-name:var(--font-poppins)] text-[28px] font-semibold leading-[36px] tracking-[-0.01em] text-[#0D0D12] transition-colors group-hover:text-[#0727A3] max-[767px]:text-[24px]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[380px] font-[family-name:var(--font-poppins)] text-[15px] leading-[28px] text-[#4B5563]">
                    {item.text}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
