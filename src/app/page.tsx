"use client";

import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ProductsSection } from "@/components/products-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { useScrollEffects } from "@/hooks/use-scroll-effects";

export default function LuxuryFabricWebsite() {
  const { scrollY } = useScrollEffects();

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navigation />
      <HeroSection scrollY={scrollY} />
      <AboutSection />
      <ProductsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
