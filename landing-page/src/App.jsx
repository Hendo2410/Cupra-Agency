import React from 'react';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import ServicesSection from './components/ServicesSection';
import ScrollingLogos from './components/ScrollingLogos';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import AboutSection from './components/AboutSection';




function App() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <ScrollingLogos />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
