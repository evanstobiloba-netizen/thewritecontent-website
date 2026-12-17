import { Navbar } from "@/components/sites/digiket/navbar";
import { Hero } from "@/components/sites/digiket/hero";
import { Services } from "@/components/sites/digiket/services";
import { Brands } from "@/components/sites/digiket/brands";
import { Feature } from "@/components/sites/digiket/feature";
import { CaseStudies } from "@/components/sites/digiket/case-studies";
import { Testimonial } from "@/components/sites/digiket/testimonial";
import { Pricing } from "@/components/sites/digiket/pricing";
import { Blog } from "@/components/sites/digiket/blog";
import { Footer } from "@/components/sites/digiket/footer";

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Brands />
      <Services />
      <Feature />
      <CaseStudies />
      <Testimonial />
      <Blog />
      <Pricing />
      <Footer />
    </main>
  );
}
