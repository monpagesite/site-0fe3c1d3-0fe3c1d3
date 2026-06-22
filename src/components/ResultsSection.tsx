import React, { useEffect, useRef } from 'react';
import { Quote, TrendingUp } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const ResultsSection: React.FC = () => {
  const { results } = siteContent;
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
      id="results"
      ref={sectionRef}
      className="py-20 md:py-28 bg-background scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div data-reveal className="opacity-0 translate-y-4 transition-all duration-700">
            <span className="inline-block bg-white text-primary rounded-full px-4 py-2 text-sm font-medium mb-4 shadow-sm">
              {results.overline}
            </span>
          </div>
          <h2
            data-reveal
            className="text-4xl md:text-5xl font-bold text-text mb-4 font-display tracking-tight whitespace-pre-line opacity-0 translate-y-4 transition-all duration-700 delay-100"
          >
            {results.headline}
          </h2>
          <p
            data-reveal
            className="text-lg text-text-muted opacity-0 translate-y-4 transition-all duration-700 delay-200"
          >
            {results.subtext}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {results.testimonials.map((testimonial, index) => (
            <div
              key={index}
              data-reveal
              className="bg-white rounded-3xl p-8 border border-border hover:shadow-[0_8px_30px_rgba(255,107,53,0.12)] hover:-translate-y-1.5 transition-all duration-300 opacity-0 translate-y-4"
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="w-10 h-10 text-primary/20" strokeWidth={2} />
              </div>

              {/* Student Info */}
              <div className="mb-4">
                <h3 className="text-xl font-bold text-text mb-1">{testimonial.name}</h3>
                <div className="text-sm font-semibold text-primary mb-2">
                  {testimonial.grade}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="inline-flex items-center gap-1 text-text-muted">
                    <TrendingUp className="w-4 h-4 text-success" />
                    {testimonial.before} → {testimonial.after}
                  </span>
                </div>
              </div>

              {/* Comment */}
              <p className="text-text-muted leading-relaxed mb-4 text-sm">
                "{testimonial.comment}"
              </p>

              {/* Period Badge */}
              <div className="inline-block bg-surface px-3 py-1 rounded-full text-xs font-medium text-text-muted">
                {testimonial.period}
              </div>
            </div>
          ))}
        </div>

        {/* Success Gallery */}
        <div
          data-reveal
          className="opacity-0 translate-y-4 transition-all duration-700 delay-600"
        >
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-border">
            <h3 className="text-2xl md:text-3xl font-bold text-text text-center mb-8 font-display">
              2024학년도 합격 현황
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {results.gallery.map((item, index) => (
                <div
                  key={index}
                  className="text-center p-6 bg-surface rounded-2xl border border-border hover:shadow-lg transition-all duration-300"
                >
                  <div className="text-4xl font-black text-primary mb-2">
                    {item.count}
                    <span className="text-2xl">명</span>
                  </div>
                  <div className="text-sm font-semibold text-text">{item.category}</div>
                </div>
              ))}
            </div>

            {/* Additional Info */}
            <div className="mt-8 pt-8 border-t border-border text-center">
              <p className="text-text-muted text-sm">
                * 실제 합격 인원 기준 (중복 합격 제외)
                <br />
                상세한 합격 명단은 학원에서 확인하실 수 있습니다
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
