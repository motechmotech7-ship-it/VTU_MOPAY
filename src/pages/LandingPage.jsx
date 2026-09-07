import LandingNavbar from "../components/landing/LandingNavbar.jsx";
import HeroSection from "../components/landing/HeroSection.jsx";
import ServicesSection from "../components/landing/ServicesSection.jsx";
import FeaturesSection from "../components/landing/FeaturesSection.jsx";
import HowItWorksSection from "../components/landing/HowItWorksSection.jsx";
import SecuritySection from "../components/landing/SecuritySection.jsx";
import AppDownloadSection from "../components/landing/AppDownloadSection.jsx";
import CTASection from "../components/landing/CTASection.jsx";
import LandingFooter from "../components/landing/LandingFooter.jsx";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-paper">
      <LandingNavbar />
      <HeroSection />
      <ServicesSection />
      <FeaturesSection />
      <HowItWorksSection />
      <SecuritySection />
      <AppDownloadSection />
      <CTASection />
      <LandingFooter />
    </div>
  );
}
