import Link from "next/link";
import { Reveal } from "./reveal";

const pillars = [
  { label: "Content Marketing", note: "Authority that converts" },
  { label: "SEO", note: "Be found by buyers" },
  { label: "Paid Amplification", note: "Scale what works" },
  { label: "Execution", note: "From plan to pipeline" },
];

function SocialIcon({ type }: { type: "ig" | "x" | "in" | "fb" | "yt" }) {
  const common = "h-7 w-7 sm:h-8 sm:w-8";
  if (type === "ig") return (
    <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="url(#ig)" />
      <circle cx="12" cy="12" r="4.2" stroke="white" strokeWidth="1.8" />
      <circle cx="17.3" cy="6.7" r="1" fill="white" />
      <defs><linearGradient id="ig" x1="4" y1="20" x2="20" y2="4"><stop stopColor="#F9A34A"/><stop offset=".5" stopColor="#E14B7A"/><stop offset="1" stopColor="#4C5FD7"/></linearGradient></defs>
    </svg>
  );
  if (type === "x") return (
    <svg viewBox="0 0 24 24" className={common} aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="6" fill="#111"/><path d="M7 7l10 10M17 7L7 17" stroke="white" strokeWidth="1.6" strokeLinecap="round"/><path d="M8 7h2.2l6 10h-2.2L8 7z" fill="white"/></svg>
  );
  if (type === "in") return (
    <svg viewBox="0 0 24 24" className={common} aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#0A66C2"/><path d="M8 10v7M8 7.5v.01M11 17v-4.1c0-1.5.8-2.2 1.9-2.2s1.8.7 1.8 2.2V17M11 10v7" stroke="white" strokeWidth="1.6" strokeLinecap="round"/></svg>
  );
  if (type === "fb") return (
    <svg viewBox="0 0 24 24" className={common} aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="10" fill="#1877F2"/><path d="M13.4 21v-6.2h2.1l.4-2.5h-2.5v-1.6c0-.7.3-1.4 1.5-1.4h1.2V7.1s-1.1-.2-2.1-.2c-2.2 0-3.6 1.3-3.6 3.8v1.9H8v2.5h2.4V21h3z" fill="white"/></svg>
  );
  return (
    <svg viewBox="0 0 24 24" className={common} aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="6" fill="#FF0000"/><path d="M10 9l5 3-5 3V9z" fill="white"/></svg>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F7F8FC] pt-[84px]">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-blob-a absolute left-1/2 top-[-140px] h-[620px] w-[min(1100px,140vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(7,39,163,0.16)_0%,rgba(16,38,157,0.08)_32%,transparent_72%)] blur-2xl" />
        <div className="hero-blob-b absolute -left-20 bottom-[10%] h-72 w-72 rounded-full bg-[#0727A3]/10 blur-[100px]" />
        <div className="hero-blob-c absolute -right-16 top-[18%] h-80 w-80 rounded-full bg-[#10269D]/10 blur-[110px]" />
        <div className="hero-grid-pan absolute inset-0 opacity-[0.55] [background-image:linear-gradient(to_right,rgba(7,39,163,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(7,39,163,0.06)_1px,transparent_1px)] [background-size:96px_96px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_35%,black_30%,transparent_100%)]" />

        {/* Confetti */}
        <span className="hero-confetti absolute left-[8%] top-[18%] h-3 w-3 rotate-12 rounded-[2px] bg-[#0727A3]/70" style={{ animationDuration: "7s", animationDelay: "0s" }} />
        <span className="hero-confetti-alt absolute left-[14%] top-[34%] h-2.5 w-2.5 rounded-full bg-[#9FB0FF]" style={{ animationDuration: "8.5s", animationDelay: "-1.2s" }} />
        <span className="hero-confetti absolute left-[22%] top-[14%] h-4 w-1.5 rotate-[25deg] rounded-full bg-[#FF8FB1]" style={{ animationDuration: "6.5s", animationDelay: "-2.4s" }} />
        <span className="hero-confetti-alt absolute left-[28%] top-[68%] h-3 w-3 rotate-45 rounded-[2px] bg-[#F7C66A]" style={{ animationDuration: "9s", animationDelay: "-0.8s" }} />
        <span className="hero-confetti absolute left-[6%] top-[62%] h-2 w-6 -rotate-12 rounded-full bg-[#7ED9A4]/80" style={{ animationDuration: "7.5s", animationDelay: "-3.1s" }} />
        <span className="hero-confetti-alt absolute right-[10%] top-[16%] h-3 w-3 rounded-full bg-[#F7C66A]" style={{ animationDuration: "8s", animationDelay: "-1.8s" }} />
        <span className="hero-confetti absolute right-[16%] top-[30%] h-4 w-1.5 -rotate-[20deg] rounded-full bg-[#FF8FB1]" style={{ animationDuration: "7.2s", animationDelay: "-2.9s" }} />
        <span className="hero-confetti-alt absolute right-[24%] top-[12%] h-2.5 w-2.5 rotate-12 rounded-[2px] bg-[#0727A3]/60" style={{ animationDuration: "6.8s", animationDelay: "-0.5s" }} />
        <span className="hero-confetti absolute right-[8%] top-[58%] h-3 w-3 rotate-45 rounded-[2px] bg-[#9FB0FF]" style={{ animationDuration: "8.8s", animationDelay: "-3.6s" }} />
        <span className="hero-confetti-alt absolute right-[20%] top-[66%] h-2 w-6 rotate-12 rounded-full bg-[#7ED9A4]/80" style={{ animationDuration: "7.8s", animationDelay: "-1.5s" }} />
        <span className="hero-confetti absolute left-[46%] top-[12%] h-2.5 w-2.5 rounded-full bg-[#FF8FB1]/80" style={{ animationDuration: "9.5s", animationDelay: "-2.2s" }} />
        <span className="hero-confetti-alt absolute left-[52%] top-[74%] h-3 w-1.5 rotate-[18deg] rounded-full bg-[#0727A3]/50" style={{ animationDuration: "7.4s", animationDelay: "-4s" }} />

        {/* Floating social icons */}
        <div className="absolute left-[4%] top-[24%] hidden rotate-[-10deg] rounded-2xl border border-white/80 bg-white/90 p-3 shadow-[0_14px_30px_rgba(13,13,18,0.10)] backdrop-blur-sm sm:block animate-float-slow">
          <SocialIcon type="ig" />
        </div>
        <div className="absolute right-[5%] top-[22%] hidden rotate-[10deg] rounded-2xl border border-white/80 bg-white/90 p-3 shadow-[0_14px_30px_rgba(13,13,18,0.10)] backdrop-blur-sm lg:block" style={{ animation: "float-slow 7s ease-in-out 1s infinite" }}>
          <SocialIcon type="in" />
        </div>
        <div className="absolute left-[10%] bottom-[18%] hidden rotate-[8deg] rounded-2xl border border-white/80 bg-white/90 p-3 shadow-[0_14px_30px_rgba(13,13,18,0.10)] backdrop-blur-sm lg:block" style={{ animation: "float-slow 7s ease-in-out 2s infinite" }}>
          <SocialIcon type="x" />
        </div>
        <div className="absolute right-[9%] bottom-[22%] hidden rotate-[-8deg] rounded-2xl border border-white/80 bg-white/90 p-3 shadow-[0_14px_30px_rgba(13,13,18,0.10)] backdrop-blur-sm sm:block" style={{ animation: "float-slow 7s ease-in-out 1.5s infinite" }}>
          <SocialIcon type="yt" />
        </div>
        <div className="absolute left-[18%] top-[72%] hidden -rotate-[12deg] rounded-2xl border border-white/80 bg-white/90 p-3 shadow-[0_14px_30px_rgba(13,13,18,0.10)] backdrop-blur-sm xl:block" style={{ animation: "float-slow 7s ease-in-out .5s infinite" }}>
          <SocialIcon type="fb" />
        </div>

        {/* Floating cards */}
        <div className="hero-float-card absolute left-[3%] top-[42%] hidden w-[190px] rotate-[-8deg] rounded-2xl border border-[#0727A3]/10 bg-white/90 p-4 shadow-[0_18px_40px_rgba(13,13,18,0.10)] backdrop-blur-sm xl:block" style={{ animationDuration: "8s", animationDelay: "-0.6s" }}>
          <p className="font-[family-name:var(--font-poppins)] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0727A3]">Content Performance</p>
          <p className="mt-2 font-[family-name:var(--font-poppins)] text-[22px] font-semibold text-[#0D0D12]">+128%</p>
          <p className="mt-1 font-[family-name:var(--font-poppins)] text-[12px] leading-[18px] text-[#6B7280]">Qualified traffic growth</p>
        </div>
        <div className="hero-float-card absolute right-[3%] top-[40%] hidden w-[200px] rotate-[7deg] rounded-2xl border border-[#0727A3]/10 bg-white/90 p-4 shadow-[0_18px_40px_rgba(13,13,18,0.10)] backdrop-blur-sm xl:block" style={{ animationDuration: "9s", animationDelay: "-2.2s" }}>
          <div className="flex items-center justify-between">
            <p className="font-[family-name:var(--font-poppins)] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0727A3]">New Lead</p>
            <span className="h-2 w-2 rounded-full bg-[#7ED9A4]" />
          </div>
          <p className="mt-3 font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#0D0D12]">Strategy call booked</p>
          <p className="mt-1 font-[family-name:var(--font-poppins)] text-[12px] leading-[18px] text-[#6B7280]">From SEO + content funnel</p>
        </div>
        <div className="hero-float-card absolute right-[14%] bottom-[12%] hidden w-[180px] rotate-[-5deg] rounded-2xl border border-[#0727A3]/10 bg-[#0D0D12] p-4 shadow-[0_18px_40px_rgba(13,13,18,0.16)] xl:block" style={{ animationDuration: "7.5s", animationDelay: "-3.4s" }}>
          <p className="font-[family-name:var(--font-poppins)] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9FB0FF]">Campaign</p>
          <p className="mt-2 font-[family-name:var(--font-poppins)] text-[14px] font-medium leading-[22px] text-white">Content + SEO + Paid Ads</p>
          <div className="mt-3 flex gap-1.5">
            {[40, 65, 45, 80, 60].map((h, i) => <span key={i} className="w-full rounded-full bg-[#0727A3]" style={{ height: 4, opacity: 0.35 + i * 0.15, transform: `scaleX(${h / 100})`, transformOrigin: "left" }} />)}
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#F7F8FC] to-transparent" />
      </div>

      <div className="mx-auto flex w-full max-w-[1400px] flex-col px-5 pb-8 pt-14 sm:px-8 sm:pt-18 lg:px-10 lg:pt-24">
        <div className="mx-auto flex w-full max-w-[1080px] flex-col items-center text-center">
          <div className="hero-fade-1 inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-full border border-[#0727A3]/10 bg-white/80 px-5 py-2.5 shadow-[0_8px_30px_rgba(13,13,18,0.04)] backdrop-blur-md">
            <span className="inline-flex items-center font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0727A3] sm:text-[12px]">
              Growth Marketing Partner
            </span>
            <span className="hidden h-3 w-px bg-[#0727A3]/15 sm:block" aria-hidden="true" />
            <span className="font-[family-name:var(--font-poppins)] text-[11px] font-medium tracking-[0.16em] text-[#4B5563] sm:text-[12px]">
              Est. 2026
            </span>
          </div>

          <h1 className="hero-fade-2 mt-8 max-w-[980px] font-[family-name:var(--font-cormorant)] text-[clamp(2.8rem,8vw,5.8rem)] font-bold leading-[0.9] tracking-[-0.04em] text-[#0D0D12]">
            Turn content, SEO &amp; paid media into a growth system that drives{" "}
            <span className="relative inline-block italic">
              <span className="predictable-revenue-light">predictable revenue.</span>
              <svg
                className="predictable-underline pointer-events-none absolute -bottom-2 left-0 h-[14px] w-full overflow-visible sm:-bottom-3 sm:h-[18px]"
                viewBox="0 0 420 18"
                fill="none"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <path d="M2 14C72 6 145 3 214 5C286 7 350 10 418 4" stroke="#0727A3" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="hero-fade-3 mt-8 max-w-[760px] font-[family-name:var(--font-poppins)] text-[16px] leading-[30px] text-[#4B5563] sm:text-[18px] sm:leading-[33px] lg:text-[20px] lg:leading-[36px]">
            We partner with ambitious small businesses to turn content into a predictable, qualified pipeline —
            through content marketing, SEO, paid amplification, and execution.
          </p>

          <div className="hero-fade-4 mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex h-[56px] w-full items-center justify-center gap-3 rounded-full bg-[#0727A3] px-8 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white shadow-[0_18px_50px_rgba(7,39,163,0.28)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#10269D] sm:w-auto"
            >
              Book Your Free Strategy Call
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex h-[56px] w-full items-center justify-center rounded-full border border-[#0D0D12]/15 bg-white/70 px-8 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#0D0D12] transition-all duration-300 hover:border-[#0727A3]/30 hover:bg-white sm:w-auto"
            >
              Explore Services
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-[family-name:var(--font-poppins)] text-[12px] uppercase tracking-[0.16em] text-[#6B7280] sm:text-[13px]">
            <span>Content Marketing</span>
            <span className="h-1 w-1 rounded-full bg-[#0727A3]" aria-hidden="true" />
            <span>SEO</span>
            <span className="h-1 w-1 rounded-full bg-[#0727A3]" aria-hidden="true" />
            <span>Paid Amplification</span>
            <span className="h-1 w-1 rounded-full bg-[#0727A3]" aria-hidden="true" />
            <span>Execution</span>
          </div>
        </div>

        <Reveal className="mx-auto mt-14 w-full max-w-[1240px] sm:mt-16" delay={120}>
          <div className="grid gap-px overflow-hidden rounded-[28px] border border-[#0727A3]/10 bg-[#0727A3]/10 shadow-[0_20px_60px_rgba(13,13,18,0.06)] sm:grid-cols-2 xl:grid-cols-4">
            {pillars.map((pillar, i) => (
              <div
                key={pillar.label}
                className="group relative bg-white px-6 py-7 transition-all duration-300 hover:bg-[#0727A3] sm:px-7 sm:py-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-[family-name:var(--font-cormorant)] text-[42px] font-bold leading-none text-[#0727A3]/35 transition-colors duration-300 group-hover:text-white/75 sm:text-[46px]">
                    0{i + 1}
                  </span>
                  <span className="mt-2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0727A3]/10 bg-[#0727A3]/[0.04] text-[#0727A3]/45 transition-all duration-300 group-hover:border-white/20 group-hover:bg-white/10 group-hover:text-white">
                    ↗
                  </span>
                </div>
                <p className="mt-10 font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-[30px] tracking-[-0.01em] text-[#0D0D12] transition-colors duration-300 group-hover:text-white sm:text-[22px]">
                  {pillar.label}
                </p>
                <p className="mt-3 font-[family-name:var(--font-poppins)] text-[14px] leading-[24px] text-[#4B5563] transition-colors duration-300 group-hover:text-white/74">
                  {pillar.note}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mx-auto mt-8 flex w-full max-w-[1240px] flex-col items-start justify-between gap-4 border-t border-[#0D0D12]/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-[family-name:var(--font-poppins)] text-[13px] leading-[22px] text-[#4B5563]">
            A connected system built for predictable, qualified pipeline.
          </p>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-3 font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.18em] text-[#4B5563] transition-colors hover:text-[#0727A3]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0D0D12]/12 text-[#0727A3]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5V19M12 19L6 13M12 19L18 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  );
}
