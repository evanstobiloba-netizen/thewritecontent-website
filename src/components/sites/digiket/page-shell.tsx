import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { Reveal } from "./reveal";

export function PageShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <section className="relative overflow-hidden bg-[#0D0D12] px-5 pb-16 pt-[132px] sm:px-8 sm:pb-20 sm:pt-[150px] lg:px-10">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-[-100px] h-[420px] w-[min(900px,130vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(7,39,163,0.55)_0%,rgba(16,38,157,0.18)_35%,transparent_72%)] blur-2xl" />
          <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:88px_88px]" />
        </div>
        <div className="relative mx-auto max-w-[1400px]">
          <Reveal>
            <p className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold uppercase tracking-[0.2em] text-[#9FB0FF]">
              {eyebrow}
            </p>
            <h1 className="mt-5 max-w-[980px] font-[family-name:var(--font-cormorant)] text-[clamp(2.6rem,7vw,4.8rem)] font-bold leading-[0.95] tracking-[-0.03em] text-white">
              {title}
            </h1>
            <p className="mt-6 max-w-[760px] font-[family-name:var(--font-poppins)] text-[17px] leading-[31px] text-white/68 sm:text-[18px] sm:leading-[33px]">
              {description}
            </p>
          </Reveal>
        </div>
      </section>
      {children}
      <Footer />
    </main>
  );
}
