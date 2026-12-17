"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "./reveal";

const testimonials = [
  {
    quote:
      "Racheal delivered exceptional content strategy and execution. Her writing style was fluid, engaging, and tailored perfectly to our target audience. We wholeheartedly recommend her services to anyone seeking high-quality content.",
    name: "Franklin Adama",
    role: "Cloudilax Solutions",
    initials: "FA",
    avatar: "/sites/digiket/twc/avatars/avatar-1.svg",
  },
  {
    quote:
      "Samuel has been a part of our marketing team as a content creator for over a year. Samuel strives to create the best content possible and is receptive to any feedback he receives.",
    name: "Jennifer Gonzales",
    role: "Find My Profession",
    initials: "JG",
    avatar: "/sites/digiket/twc/avatars/avatar-2.svg",
  },
  {
    quote:
      "I am blown away by Samuel's work. He's really good at what he does. The website copy is so good and has exceeded my expectations.",
    name: "Timothy Gambu",
    role: "Gatimo Photography",
    initials: "TG",
    avatar: "/sites/digiket/twc/avatars/avatar-3.svg",
  },
];

export function Testimonial() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  return (
    <section className="bg-[#F4F3F0] py-24 max-[767px]:py-16">
      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 xl:grid-cols-[0.7fr_1.3fr] xl:gap-12">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0727A3]">
                Testimonials
              </p>
              <h2 className="mt-5 font-[family-name:var(--font-cormorant)] text-[60px] font-bold leading-[0.96] tracking-[-0.02em] text-[#0D0D12] max-[767px]:text-[42px]">
                What our <span className="italic text-[#0727A3]">clients say.</span>
              </h2>
              <p className="mt-6 max-w-[360px] font-[family-name:var(--font-poppins)] text-[16px] leading-[30px] text-[#4B5563]">
                Real feedback from businesses we&apos;ve helped grow through content, SEO, and strategy.
              </p>
              <div className="mt-10 flex items-center gap-3">
                {testimonials.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    aria-label={`Show testimonial ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`relative h-12 w-12 overflow-hidden rounded-full border-2 transition-all ${i === index ? "border-[#0727A3] ring-4 ring-[#0727A3]/10" : "border-transparent opacity-60 hover:opacity-100"}`}
                  >
                    <Image src={item.avatar} alt={item.name} fill className="object-cover" sizes="48px" />
                  </button>
                ))}
              </div>
            </div>

            <div className="relative rounded-[32px] bg-white p-10 shadow-[0_20px_60px_rgba(13,13,18,0.06)] max-[767px]:p-7">
              <span className="absolute right-10 top-6 font-[family-name:var(--font-cormorant)] text-[140px] leading-none text-[#0727A3]/[0.08]">&ldquo;</span>
              <p className="max-w-[760px] font-[family-name:var(--font-cormorant)] text-[28px] font-medium leading-[1.25] tracking-[-0.01em] text-[#0D0D12] sm:text-[34px] lg:text-[42px] lg:leading-[1.2]">
                {t.quote}
              </p>
              <div className="mt-10 flex items-center gap-4 border-t border-[#E8E8EC] pt-6">
                <div className="relative h-14 w-14 overflow-hidden rounded-full ring-4 ring-[#0727A3]/10">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" sizes="56px" />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold text-[#0D0D12]">{t.name}</p>
                  <p className="font-[family-name:var(--font-poppins)] text-[14px] text-[#6B7280]">{t.role}</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
