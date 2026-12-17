"use client";

import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <div>
      {sent ? (
        <div className="rounded-[24px] bg-white px-6 py-14 text-center shadow-[0_10px_30px_rgba(13,13,18,0.04)]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0727A3]/10 text-[#0727A3]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12.5L10 17.5L19 6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <h3 className="mt-6 font-[family-name:var(--font-poppins)] text-[28px] font-semibold text-[#0D0D12]">Message received</h3>
          <p className="mx-auto mt-3 max-w-[420px] font-[family-name:var(--font-poppins)] text-[16px] leading-[28px] text-[#4B5563]">
            Thanks for reaching out. We&apos;ll get back to you to schedule your free 30-minute strategy call.
          </p>
        </div>
      ) : (
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <div>
            <label className="mb-2 block font-[family-name:var(--font-poppins)] text-[14px] font-medium text-[#0D0D12]" htmlFor="name">Name</label>
            <input id="name" name="name" required className="h-[54px] w-full rounded-[14px] border border-[#D9DCE3] bg-white px-4 font-[family-name:var(--font-poppins)] text-[15px] text-[#0D0D12] outline-none transition-all focus:border-[#0727A3] focus:ring-4 focus:ring-[#0727A3]/[0.06]" placeholder="Your name" />
          </div>
          <div>
            <label className="mb-2 block font-[family-name:var(--font-poppins)] text-[14px] font-medium text-[#0D0D12]" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required className="h-[54px] w-full rounded-[14px] border border-[#D9DCE3] bg-white px-4 font-[family-name:var(--font-poppins)] text-[15px] text-[#0D0D12] outline-none transition-all focus:border-[#0727A3] focus:ring-4 focus:ring-[#0727A3]/[0.06]" placeholder="you@company.com" />
          </div>
          <div>
            <label className="mb-2 block font-[family-name:var(--font-poppins)] text-[14px] font-medium text-[#0D0D12]" htmlFor="service">Service interested in</label>
            <select id="service" name="service" className="h-[54px] w-full rounded-[14px] border border-[#D9DCE3] bg-white px-4 font-[family-name:var(--font-poppins)] text-[15px] text-[#0D0D12] outline-none transition-all focus:border-[#0727A3] focus:ring-4 focus:ring-[#0727A3]/[0.06]">
              <option>Content Marketing</option>
              <option>SEO</option>
              <option>Paid Advertising</option>
              <option>Social Media Management</option>
              <option>Full Growth System</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block font-[family-name:var(--font-poppins)] text-[14px] font-medium text-[#0D0D12]" htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} className="w-full rounded-[14px] border border-[#D9DCE3] bg-white px-4 py-3 font-[family-name:var(--font-poppins)] text-[15px] text-[#0D0D12] outline-none transition-all focus:border-[#0727A3] focus:ring-4 focus:ring-[#0727A3]/[0.06]" placeholder="Tell us about your business and goals" />
          </div>
          <button type="submit" className="inline-flex h-[56px] w-full items-center justify-center rounded-full bg-[#0727A3] px-8 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white shadow-[0_14px_40px_rgba(7,39,163,0.25)] transition-all hover:-translate-y-0.5 hover:bg-[#10269D]">
            Book Your Free Strategy Call
          </button>
          <p className="font-[family-name:var(--font-poppins)] text-[13px] leading-[22px] text-[#6B7280]">Free 30-minute call. No hard sell — just a conversation.</p>
        </form>
      )}
    </div>
  );
}
