import type { Metadata } from "next";
import { ServiceDetail } from "@/components/sites/digiket/service-detail";

export const metadata: Metadata = { title: "Social Media Management | The Write Content" };

export default function Page() {
  return (
    <ServiceDetail
      eyebrow="Social Media Management"
      title="A consistent social presence that supports growth."
      description="Consistent, strategic social presence across the platforms that matter to your audience. We handle the posting, the community, and the growth."
      points={[
        "Strategic planning across the platforms that matter",
        "Consistent posting and brand-aligned content",
        "Community management and audience engagement",
        "Growth focused on the channels that drive results",
      ]}
    />
  );
}
