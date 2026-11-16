import React from 'react';
import HeroSection from '../components/HeroSection';
import QuoteForm from '../components/QuoteForm';
import AboutUs from '../components/AboutUs';
import CountersSection from '../components/CountersSection';
import OurServicesGallery from '../components/OurServicesGallery';
import InstallationStatement from '../components/InstallationStatement';
import WhyChooseUsParallax from '../components/WhyChooseUsParallax';
import CallToActionBanner from '../components/CallToActionBanner';
import TestimonialsSection from '../components/TestimonialsSection';
import FAQSection from '../components/FAQSection';

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Quote Form */}
      <QuoteForm />

      {/* About Us Preview */}
      <AboutUs />

      {/* Counters Section */}
      <CountersSection />

      {/* Our Services Gallery */}
      <OurServicesGallery />

      {/* Installation Statement */}
      <InstallationStatement />

      {/* Why Choose Us (Parallax) */}
      <WhyChooseUsParallax />

      {/* Call to Action Banner */}
      <CallToActionBanner />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* FAQ Section */}
      <FAQSection />
    </>
  );
};

export default Home;
