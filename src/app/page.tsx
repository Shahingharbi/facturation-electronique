"use client";

import { useState } from "react";
import { TopBanner } from "@/components/TopBanner";
import { Navbar } from "@/components/Navbar";
import { TrustBar } from "@/components/TrustBar";
import { HeroSection } from "@/components/HeroSection";
import { SocialProofSection } from "@/components/SocialProofSection";
import { WhyWalletSection } from "@/components/WhyWalletSection";
import { WalletStatsSection } from "@/components/WalletStatsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { AudienceSection } from "@/components/AudienceSection";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { PricingSection } from "@/components/PricingSection";
import { SuperIndepCallout } from "@/components/shared/SuperIndepCallout";
import { BlogTeaserSection } from "@/components/BlogTeaserSection";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <>
      <TopBanner onDismiss={() => setBannerVisible(false)} />
      <div style={{ paddingTop: bannerVisible ? 52 : 0 }}>
        <Navbar bannerVisible={bannerVisible} />
        <main>
          <HeroSection />
          <TrustBar />
          <SocialProofSection />
          <WalletStatsSection />
          <WhyWalletSection />
          <HowItWorksSection />
          <FeaturesSection />
          <AudienceSection />
          <GoogleReviewsSection />
          <PricingSection />
          <SuperIndepCallout />
          <BlogTeaserSection />
          <FAQSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
}
