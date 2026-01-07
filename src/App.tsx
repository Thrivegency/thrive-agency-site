import { useState, useEffect } from 'react';
import SEO from './components/SEO';
import HeroSection from './components/landing/HeroSection';
import ServicesSection from './components/landing/ServicesSection';
import ProcessSection from './components/landing/ProcessSection';
import TeamSection from './components/landing/TeamSection';
import SocialProof from './components/landing/SocialProof';
import CaseStudies from './components/landing/CaseStudies';
import VerticalVideoCarousel from './components/landing/VerticalVideoCarousel';
import WorkShowcase from './components/landing/WorkShowcase';
import WhoWeWorkWith from './components/landing/WhoWeWorkWith';
import ClientLogos from './components/landing/ClientLogos';
import ResultsKPI from './components/landing/ResultsKPI';
import WhyChooseUs from './components/landing/WhyChooseUs';
import CTASection from './components/landing/CTASection';
import Footer from './components/landing/Footer';
import AdminPanel from './components/admin/AdminPanel';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkRoute = () => {
      setIsAdmin(window.location.hash === '#admin');
    };

    checkRoute();
    window.addEventListener('hashchange', checkRoute);
    return () => window.removeEventListener('hashchange', checkRoute);
  }, []);

  if (isAdmin) {
    return <AdminPanel />;
  }

  return (
    <>
      <SEO />
      <div className="bg-gray-950">
        <HeroSection />
        <VerticalVideoCarousel />
        <WhoWeWorkWith />
        <ClientLogos />
        <ServicesSection />
        <ProcessSection />
        <TeamSection />
        <SocialProof />
        <CaseStudies />
        <ResultsKPI />
        <WorkShowcase />
        <WhyChooseUs />
        <CTASection />
        <Footer />
      </div>
    </>
  );
}

export default App;
