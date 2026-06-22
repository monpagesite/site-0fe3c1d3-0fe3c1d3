import React, { useEffect, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const HeroSection: React.FC = () => {
  const { hero } = siteContent;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('[data-reveal]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center bg-gradient-to-br from-background via-surface to-[#FFE4C4] pt-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Left Content - 60% */}
          <div className="lg:col-span-3 space-y-8">
            {/* Badge */}
            <div data-reveal className="opacity-0 translate-y-4 transition-all duration-700">
              <span className="inline-block bg-surface text-primary rounded-full px-4 py-1.5 text-sm font-medium shadow-sm">
                {hero.badge}
              </span>
            </div>

            {/* Headline */}
            <h1
              data-reveal
              className="opacity-0 translate-y-4 transition-all duration-700 delay-100"
            >
              <div className="font-display text-5xl md:text-7xl leading-[1.1] tracking-tight text-text font-black">
                {hero.headline.line1}
                <br />
                <span className="text-primary">{hero.headline.line2}</span>
              </div>
            </h1>

            {/* Subtext */}
            <p
              data-reveal
              className="text-lg md:text-xl text-text-muted max-w-xl leading-relaxed opacity-0 translate-y-4 transition-all duration-700 delay-200"
            >
              {hero.subtext.split('\n').map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i < hero.subtext.split('\n').length - 1 && <br />}
                </React.Fragment>
              ))}
            </p>

            {/* CTA Buttons */}
            <div
              data-reveal
              className="flex flex-col sm:flex-row gap-4 opacity-0 translate-y-4 transition-all duration-700 delay-300"
            >
              <button
                onClick={() => scrollToSection('#contact')}
                className="px-8 py-4 bg-primary text-white rounded-full text-lg font-semibold hover:bg-primary-dark hover:shadow-[0_8px_30px_rgba(255,107,53,0.25)] transition-all duration-300 transform hover:-translate-y-0.5"
              >
                {hero.cta.primary}
              </button>
              <button
                onClick={() => scrollToSection('#results')}
                className="px-8 py-4 border-2 border-primary text-primary rounded-full text-lg font-semibold hover:bg-surface transition-all duration-300"
              >
                {hero.cta.secondary}
              </button>
            </div>

            {/* Trust Strip */}
            <div
              data-reveal
              className="flex flex-wrap gap-6 pt-4 opacity-0 translate-y-4 transition-all duration-700 delay-400"
            >
              {hero.trustStrip.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-text-muted">
                  <CheckCircle2 className="w-5 h-5 text-accent" strokeWidth={2} />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual - 40% */}
          <div
            data-reveal
            className="lg:col-span-2 opacity-0 scale-95 transition-all duration-700 delay-500"
          >
            <div className="relative">
              {/* Decorative Background */}
              <div className="absolute inset-0 bg-gradient-radial from-surface/50 to-transparent rounded-3xl" />
              
              {/* Main Visual Element */}
              <div className="relative bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgba(255,107,53,0.12)] border border-border">
                <div className="text-center space-y-6">
                  {/* Large Stat */}
                  <div className="space-y-2">
                    <div className="text-8xl md:text-9xl font-black text-transparent bg-gradient-to-br from-primary to-secondary bg-clip-text leading-none">
                      92%
                    </div>
                    <div className="text-xl md:text-2xl font-bold text-text">
                      명문대 합격률
                    </div>
                  </div>

                  {/* Supporting Stats */}
                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border">
                    <div className="text-center">
                      <div className="text-3xl font-black text-secondary">156명</div>
                      <div className="text-sm text-text-muted mt-1">합격생</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-black text-accent">20년</div>
                      <div className="text-sm text-text-muted mt-1">전문 경력</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Shapes */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-secondary/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
