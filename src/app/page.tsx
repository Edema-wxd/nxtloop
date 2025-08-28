"use client";

import {
  HeroSection,
  AboutSection,
  FeaturesSection,
  ChildCenteredSection,
  HowItWorksSection,
  TestimonialsSection,
  PricingSection,
  CTASection,
} from "@/components";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-50 via-rose-50 to-violet-50">
      {/* Decorative background accents for vibrancy */}
      <span className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gradient-to-br from-sky-300/40 via-sky-200/30 to-transparent blur-3xl" />
      <span className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-gradient-to-tr from-rose-300/40 via-fuchsia-200/30 to-transparent blur-3xl" />
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <ChildCenteredSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
    </div>
  );
}
