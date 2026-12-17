import type { Metadata } from "next";
import { ServiceDetail } from "@/components/sites/digiket/service-detail";

export const metadata: Metadata = { title: "Content Marketing | The Write Content" };

export default function Page() {
  return (
    <ServiceDetail
      eyebrow="Content Marketing"
      title="Content that builds authority and drives revenue."
      description="Strategy-led content that builds authority and drives organic traffic. Blog articles, case studies, whitepapers, and web copy — all written to rank and convert."
      points={[
        "Revenue-focused content strategy and planning",
        "Blog articles, case studies, whitepapers, and web copy",
        "Messaging tailored to your audience and buyers",
        "Content built to rank, attract, and convert",
      ]}
    />
  );
}
