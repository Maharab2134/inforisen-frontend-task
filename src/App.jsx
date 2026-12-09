import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsGrid from './components/StatsGrid';
import InteractiveTabs from './components/InteractiveTabs';
import FeatureCards from './components/FeatureCards';
import OrbitalEcosystem from './components/OrbitalEcosystem';
import KeyFeaturesCarousel from './components/KeyFeaturesCarousel';
import CryptoHighlight from './components/CryptoHighlight';
import ServicesGrid from './components/ServicesGrid';
import AccordionSection from './components/AccordionSection';
import AffiliateShowcase from './components/AffiliateShowcase';
import PartnersMarquee from './components/PartnersMarquee';
import TestimonialsSection from './components/TestimonialsSection';
import TimelineRoadmap from './components/TimelineRoadmap';
import BlogSection from './components/BlogSection';
import PaymentPartners from './components/PaymentPartners';
import Footer from './components/Footer';
import { benefitAccordions, faqAccordions } from './data/landingData';
import faqBg from './assets/faq-bg.jpg';

export default function App() {
  const [isDay, setIsDay] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDay ? 'light' : 'dark');
  }, [isDay]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen transition-colors duration-300 ${
          isDay ? 'bg-[#FAF7F2] text-[#111827]' : 'bg-[#000000] text-white'
        }`}
      >
        <Navbar isDay={isDay} onToggleTheme={() => setIsDay((prev) => !prev)} />

        <main>
          <Hero />

          <StatsGrid />
          <div className="section-divider" />

          <InteractiveTabs />
          <div className="section-divider" />

          <FeatureCards />
          <OrbitalEcosystem />

          <KeyFeaturesCarousel />
          <CryptoHighlight />

          <ServicesGrid />

          <AccordionSection
            id="who-benefits"
            badge="Who can benefit"
            title="Who Can Benefit"
            highlight="From Our SMM Services?"
            subtitle="From solo creators to large agencies, our panel serves anyone who needs faster, more reliable social media growth at a price that makes sense for their budget."
            ctaLabel="Don't Wait"
            items={benefitAccordions}
          />

          <AffiliateShowcase />
          <PartnersMarquee />
          <KeyFeaturesCarousel />
          <TestimonialsSection />
          <TimelineRoadmap />

          <AccordionSection
            id="faq"
            badge="Frequently Asked Question"
            title="Most Asked Questions"
            highlight="On Our SMM Panel"
            subtitle="See our replies to some of the most asked questions about SMM panels."
            ctaLabel="Contact Us"
            items={faqAccordions}
            backgroundImage={faqBg}
          />

          <BlogSection />
          <PaymentPartners />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
