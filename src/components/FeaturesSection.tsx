import React, { useEffect, useRef } from 'react';
import { Users, Award, Laptop, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  users: Users,
  award: Award,
  laptop: Laptop,
};

const FeaturesSection: React.FC = () => {
  const { features } = siteContent;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('[data-reveal]');
            elements.forEach((el) => {
              el.classList.add('animate-in');
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="py-20 md:py-28 bg-white scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div data-reveal className="opacity-0 translate-y-4 transition-all duration-700">
            <span className="inline-block bg-surface text-primary rounded-full px-4 py-2 text-sm font-medium mb-4">
              {features.overline}
            </span>
          </div>
          <h2
            data-reveal
            className="text-4xl md:text-5xl font-bold text-text font-display tracking-tight whitespace-pre-line opacity-0 translate-y-4 transition-all duration-700 delay-100"
          >
            {features.headline}
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.items.map((feature, index) => {
            const Icon = iconMap[feature.icon];

            return (
              <div
                key={index}
                data-reveal
                className="bg-surface rounded-3xl p-8 md:p-10 border border-border hover:shadow-[0_8px_30px_rgba(255,107,53,0.12)] hover:-translate-y-1.5 transition-all duration-300 opacity-0 translate-y-4"
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 shadow-lg">
                  <Icon className="w-8 h-8 text-white" strokeWidth={2} />
                </div>

                {/* Content */}
                <h3 className="text-2xl md:text-3xl font-bold text-text mb-4 font-display">
                  {feature.title}
                </h3>

                <p className="text-text-muted leading-relaxed mb-6">
                  {feature.description}
                </p>

                {/* Stat Badge */}
                <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-border">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                  <span className="text-sm font-semibold text-text">{feature.stat}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          data-reveal
          className="mt-16 text-center opacity-0 translate-y-4 transition-all duration-700 delay-500"
        >
          <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-8 md:p-12 border border-border">
            <h3 className="text-2xl md:text-3xl font-bold text-text mb-4 font-display">
              지금 바로 무료 상담을 받아보세요
            </h3>
            <p className="text-text-muted mb-6 max-w-2xl mx-auto">
              학생의 현재 학습 상태를 정확히 진단하고, 맞춤형 학습 계획을 제안해드립니다
            </p>
            <button
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-8 py-4 bg-primary text-white rounded-full text-lg font-semibold hover:bg-primary-dark hover:shadow-[0_8px_30px_rgba(255,107,53,0.25)] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              무료 상담 신청하기
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
