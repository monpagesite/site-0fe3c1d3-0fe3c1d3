import React, { useEffect, useRef } from 'react';
import {
  Calculator,
  BookOpen,
  FlaskConical,
  BookText,
  LucideIcon,
} from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  calculator: Calculator,
  'book-open': BookOpen,
  'flask-conical': FlaskConical,
  'book-text': BookText,
};

const CoursesSection: React.FC = () => {
  const { courses } = siteContent;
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
      id="courses"
      ref={sectionRef}
      className="py-20 md:py-28 bg-background scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div data-reveal className="opacity-0 translate-y-4 transition-all duration-700">
            <span className="inline-block bg-white text-primary rounded-full px-4 py-2 text-sm font-medium mb-4 shadow-sm">
              {courses.overline}
            </span>
          </div>
          <h2
            data-reveal
            className="text-4xl md:text-5xl font-bold text-text mb-4 font-display tracking-tight opacity-0 translate-y-4 transition-all duration-700 delay-100"
          >
            {courses.headline}
          </h2>
          <p
            data-reveal
            className="text-lg text-text-muted opacity-0 translate-y-4 transition-all duration-700 delay-200"
          >
            {courses.subtext}
          </p>
        </div>

        {/* Course Grid - Bento Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.items.map((course, index) => {
            const Icon = iconMap[course.icon];
            const isLarge = course.size === 'large';

            return (
              <div
                key={course.id}
                data-reveal
                className={`
                  bg-white rounded-3xl p-8 md:p-10 border border-border
                  hover:shadow-[0_8px_30px_rgba(255,107,53,0.12)]
                  hover:-translate-y-1.5
                  transition-all duration-300
                  opacity-0 translate-y-4
                  ${isLarge ? 'lg:col-span-2 lg:row-span-2' : 'lg:col-span-2'}
                `}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center rounded-2xl mb-6 ${
                    course.color === 'primary'
                      ? 'bg-primary/10 text-primary'
                      : course.color === 'secondary'
                      ? 'bg-secondary/10 text-secondary'
                      : 'bg-accent/10 text-accent'
                  } ${isLarge ? 'w-16 h-16' : 'w-14 h-14'}`}
                >
                  <Icon className={isLarge ? 'w-8 h-8' : 'w-7 h-7'} strokeWidth={2} />
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div>
                    <h3
                      className={`font-bold text-text mb-1 font-display ${
                        isLarge ? 'text-3xl md:text-4xl' : 'text-2xl md:text-3xl'
                      }`}
                    >
                      {course.title}
                    </h3>
                    <div className="text-sm text-text-muted font-medium uppercase tracking-wider">
                      {course.subtitle}
                    </div>
                  </div>

                  <p className={`text-text-muted leading-relaxed ${isLarge ? 'text-lg' : ''}`}>
                    {course.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2 pt-2">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          className={`inline-block w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${
                            course.color === 'primary'
                              ? 'bg-primary'
                              : course.color === 'secondary'
                              ? 'bg-secondary'
                              : 'bg-accent'
                          }`}
                        />
                        <span className="text-sm text-text-muted leading-relaxed">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
