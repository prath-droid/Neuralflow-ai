import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import SocialProof from "@/components/sections/SocialProof";
import Pricing from "@/components/sections/Pricing";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" aria-label="NeuralFlow AI platform landing page">
        <Hero />
        <Features />
        <SocialProof />
        <Pricing />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
