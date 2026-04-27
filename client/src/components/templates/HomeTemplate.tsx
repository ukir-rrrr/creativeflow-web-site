import {
  CTABanner,
  Footer,
  HeroSection,
  Navbar,
  ServicesSection,
  StrengthsSection,
  WorksSection,
} from "@/components/organisms";

export default function HomeTemplate() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <WorksSection />
        <StrengthsSection />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
