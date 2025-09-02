import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import NichesSection from './components/NichesSection';
import WhyChooseUs from './components/WhyChooseUs';
import ResultsProof from './components/ResultsProof';
import CTABanner from './components/CTABanner';
import FAQ from './components/FAQ';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import Compliance from './components/Compliance';
import ThankYou from './components/ThankYou';
import Demo from './components/Demo';

const HomePage = () => (
  <>
    <Hero />
    <HowItWorks />
    <NichesSection />
    <WhyChooseUs />
    <ResultsProof />
    <CTABanner />
    <FAQ />
    <AboutUs />
    <Contact />
  </>
);

const AppContent = () => {
  const location = useLocation();
  const isThankYouPage = location.pathname === '/thank-you';
  const isDemoPage = location.pathname === '/demo';
  const showHeader = !isThankYouPage && !isDemoPage;

  return (
    <div className="min-h-screen">
      {showHeader && <Header />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/compliance" element={<Compliance />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/demo" element={<Demo />} />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;