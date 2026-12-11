import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Services } from "@/components/home/Services";
import { Manifesto } from "@/components/home/Manifesto";
import { Process } from "@/components/home/Process";
import { Results } from "@/components/home/Results";
import { Team } from "@/components/home/Team";
import { BlogPreview } from "@/components/home/BlogPreview";
import { Values } from "@/components/home/Values";
import { CTASection } from "@/components/home/CTASection";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  sameAs: [],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Marquee />
      <Services />
      <Manifesto />
      <Process />
      <Results />
      <Team />
      <BlogPreview />
      <Values />
      <CTASection />
    </>
  );
}
