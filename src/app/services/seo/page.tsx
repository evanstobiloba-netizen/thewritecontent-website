import type { Metadata } from "next";
import { ServiceDetail } from "@/components/sites/digiket/service-detail";

export const metadata: Metadata = { title: "SEO | The Write Content" };

export default function Page() {
  return (
    <ServiceDetail
      eyebrow="Search Engine Optimisation"
      title="Get found by the right people at the right time."
      description="From keyword research to on-page optimisation, we help your business get found by the right people at the right time."
      points={[
        "Keyword research focused on buyer intent",
        "On-page optimisation and technical SEO foundations",
        "Content optimisation for rankings and conversions",
        "Performance tracking and continuous improvement",
      ]}
    />
  );
}
