import React, { useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TrustProofSection from './components/TrustProofSection';
import CoursesSection from './components/CoursesSection';
import FeaturesSection from './components/FeaturesSection';
import ResultsSection from './components/ResultsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Add animation class when elements come into view
    const style = document.createElement('style');
    style.textContent = `
      [data-reveal].animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
      }
      
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <TrustProofSection />
        <CoursesSection />
        <FeaturesSection />
        <ResultsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
