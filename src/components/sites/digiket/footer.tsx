import Image from "next/image";
import Link from "next/link";

const services = [
  { label: "Content Marketing", href: "/services/content-marketing" },
  { label: "SEO", href: "/services/seo" },
  { label: "Paid Advertising", href: "/services/paid-advertising" },
  { label: "Social Media Management", href: "/services/social-media" },
];

const company = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#0D0D12] pt-16 text-white">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 xl:grid-cols-[1.1fr_0.7fr_0.8fr_0.9fr]">
          <div>
            <Image
              src="/sites/digiket/twc/logo-white.png"
              alt="The Write Content"
              width={90}
              height={90}
              className="h-[72px] w-auto"
            />
            <p className="mt-6 max-w-[300px] font-[family-name:var(--font-poppins)] text-[15px] leading-[28px] text-white/65">
              A growth marketing partner helping ambitious small businesses turn content, SEO, and paid media into a
              predictable revenue system.
            </p>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-poppins)] text-[14px] font-semibold uppercase tracking-[0.14em] text-white">
              Quick Links
            </h4>
            <ul className="mt-6 space-y-3">
              {company.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="font-[family-name:var(--font-poppins)] text-[15px] leading-[28px] text-white/65 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-poppins)] text-[14px] font-semibold uppercase tracking-[0.14em] text-white">
              Services
            </h4>
            <ul className="mt-6 space-y-3">
              {services.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="font-[family-name:var(--font-poppins)] text-[15px] leading-[28px] text-white/65 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-poppins)] text-[14px] font-semibold uppercase tracking-[0.14em] text-white">
              Let&apos;s Connect
            </h4>
            <p className="mt-6 font-[family-name:var(--font-poppins)] text-[15px] leading-[28px] text-white/65">
              Connect with us on social media and let&apos;s build your growth system.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { label: "X", href: "/" },
                { label: "In", href: "/" },
                { label: "Ig", href: "/" },
                { label: "Fb", href: "/" },
              ].map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 font-[family-name:var(--font-poppins)] text-[12px] font-semibold text-white/80 transition-colors hover:bg-[#0727A3] hover:border-[#0727A3]"
                >
                  {s.label}
                </Link>
              ))}
            </div>
            <Link
              href="/contact"
              className="mt-8 inline-flex font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#9FB0FF] underline decoration-[#9FB0FF]/40 underline-offset-4 hover:text-white"
            >
              Book a Free Strategy Call
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
          <p className="font-[family-name:var(--font-poppins)] text-[14px] text-white/45">
            © {new Date().getFullYear()} The Write Content. All rights reserved.
          </p>
          <p className="font-[family-name:var(--font-poppins)] text-[14px] text-white/45">
            Developed by{" "}
            <Link href="/contact" className="text-white/70 hover:text-white">
              Jray
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
