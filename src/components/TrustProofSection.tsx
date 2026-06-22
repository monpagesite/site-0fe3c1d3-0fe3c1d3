import React, { useEffect, useRef, useState } from 'react';
import { siteContent } from '../lib/siteContent';

const TrustProofSection: React.FC = () => {
  const { trustProof } = siteContent;
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            const elements = entry.target.querySelectorAll('[data-reveal]');
            elements.forEach((el) => {
              el.classList.add('animate-in');
            });

            // Animate numbers
            const statElements = entry.target.querySelectorAll('[data-stat]');
            statElements.forEach((el) => {
              const target = el.getAttribute('data-stat');
              if (target) {
                animateNumber(el as HTMLElement, target);
              }
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateNumber = (element: HTMLElement, target: string) => {
    const isPercentage = target.includes('%');
    const numericValue = parseInt(target.replace(/[^0-9]/g, ''));
    const duration = 1500;
    const steps = 60;
    const stepValue = numericValue / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += stepValue;
      if (current >= numericValue) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = isPercentage
          ? `${Math.floor(current)}%`
          : `${Math.floor(current)}${target.replace(/[0-9]/g, '')}`;
      }
    }, duration / steps);
  };

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div data-reveal className="opacity-0 translate-y-4 transition-all duration-700">
            <span className="inline-block bg-surface text-primary rounded-full px-4 py-2 text-sm font-medium mb-4">
              {trustProof.overline}
            </span>
          </div>
          <h2
            data-reveal
            className="text-4xl md:text-5xl font-bold text-text font-display tracking-tight opacity-0 translate-y-4 transition-all duration-700 delay-100"
          >
            {trustProof.headline}
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {trustProof.stats.map((stat, index) => (
            <div
              key={index}
              data-reveal
              className="text-center opacity-0 translate-y-4 transition-all duration-700"
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div
                data-stat={stat.number}
                className="text-5xl md:text-6xl font-black text-primary mb-2"
              >
                0
              </div>
              <div className="text-base text-text-muted font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Teacher Credentials */}
        <div
          data-reveal
          className="opacity-0 translate-y-4 transition-all duration-700 delay-500"
        >
          <div className="bg-surface rounded-3xl p-8 md:p-10 border border-border">
            <h3 className="text-2xl font-bold text-text text-center mb-8 font-display">
              전문 강사진
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {trustProof.teachers.map((teacher, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-3 shadow-lg">
                    <span className="text-white font-bold text-2xl">
                      {teacher.initials}
                    </span>
                  </div>
                  <div className="font-bold text-text mb-1">{teacher.name} 선생님</div>
                  <div className="text-sm text-text-muted leading-snug">
                    {teacher.credential}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustProofSection;
