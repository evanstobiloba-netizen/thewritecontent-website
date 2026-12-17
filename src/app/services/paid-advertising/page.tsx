import type { Metadata } from "next";
import { ServiceDetail } from "@/components/sites/digiket/service-detail";

export const metadata: Metadata = { title: "Paid Advertising | The Write Content" };

export default function Page() {
  return (
    <ServiceDetail
      eyebrow="Paid Advertising"
      title="Paid campaigns that amplify a system that works."
      description="Targeted campaigns on Meta, Google, and LinkedIn designed to reach your ideal customers and generate qualified leads."
      points={[
        "Targeted campaigns on Meta, Google, and LinkedIn",
        "Audience and offer strategy built for qualified leads",
        "Creative and messaging aligned with your content system",
        "Measurement and optimisation based on real performance",
      ]}
    />
  );
}
