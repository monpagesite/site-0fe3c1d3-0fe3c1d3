import React, { useState, useEffect, useRef } from 'react';
import { Phone, MapPin, MessageCircle, Send, Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const ContactSection: React.FC = () => {
  const { contact } = siteContent;
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    grade: '',
    subject: '',
    message: '',
    privacy: false,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        grade: '',
        subject: '',
        message: '',
        privacy: false,
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 md:py-28 bg-white scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div data-reveal className="opacity-0 translate-y-4 transition-all duration-700">
            <span className="inline-block bg-surface text-primary rounded-full px-4 py-2 text-sm font-medium mb-4">
              {contact.overline}
            </span>
          </div>
          <h2
            data-reveal
            className="text-4xl md:text-5xl font-bold text-text mb-4 font-display tracking-tight whitespace-pre-line opacity-0 translate-y-4 transition-all duration-700 delay-100"
          >
            {contact.headline}
          </h2>
          <p
            data-reveal
            className="text-lg text-text-muted opacity-0 translate-y-4 transition-all duration-700 delay-200"
          >
            {contact.subtext}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div
            data-reveal
            className="opacity-0 translate-y-4 transition-all duration-700 delay-300"
          >
            <div className="bg-surface rounded-3xl p-8 md:p-10 border border-border">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-text mb-2"
                  >
                    {contact.form.fields.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    placeholder="홍길동"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-text mb-2"
                  >
                    {contact.form.fields.phone}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    placeholder="010-1234-5678"
                  />
                </div>

                {/* Grade & Subject */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="grade"
                      className="block text-sm font-semibold text-text mb-2"
                    >
                      {contact.form.fields.grade}
                    </label>
                    <select
                      id="grade"
                      name="grade"
                      value={formData.grade}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    >
                      <option value="">선택하세요</option>
                      {contact.form.grades.map((grade) => (
                        <option key={grade} value={grade}>
                          {grade}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-semibold text-text mb-2"
                    >
                      {contact.form.fields.subject}
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    >
                      <option value="">선택하세요</option>
                      {contact.form.subjects.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-text mb-2"
                  >
                    {contact.form.fields.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                    placeholder="궁금하신 점이나 상담받고 싶은 내용을 적어주세요"
                  />
                </div>

                {/* Privacy Checkbox */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="privacy"
                    name="privacy"
                    checked={formData.privacy}
                    onChange={handleChange}
                    required
                    className="mt-1 w-5 h-5 rounded border-border text-primary focus:ring-2 focus:ring-primary/20"
                  />
                  <label htmlFor="privacy" className="text-sm text-text-muted">
                    {contact.form.privacy}
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitted}
                  className="w-full px-8 py-4 bg-primary text-white rounded-full text-lg font-semibold hover:bg-primary-dark hover:shadow-[0_8px_30px_rgba(255,107,53,0.25)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitted ? (
                    <>
                      <Check className="w-5 h-5" />
                      신청 완료
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      {contact.form.submit}
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info */}
          <div
            data-reveal
            className="opacity-0 translate-y-4 transition-all duration-700 delay-400 space-y-6"
          >
            {/* Phone */}
            <div className="bg-surface rounded-3xl p-8 border border-border hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="font-bold text-text mb-1">
                    {contact.info.phone.label}
                  </h3>
                  <a
                    href={`tel:${contact.info.phone.value}`}
                    className="text-2xl font-black text-primary hover:text-primary-dark transition-colors"
                  >
                    {contact.info.phone.value}
                  </a>
                  <p className="text-sm text-text-muted mt-2">
                    {contact.info.phone.available}
                  </p>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-surface rounded-3xl p-8 border border-border hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-accent" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="font-bold text-text mb-2">
                    {contact.info.location.label}
                  </h3>
                  <p className="text-text-muted leading-relaxed">
                    {contact.info.location.address}
                    <br />
                    {contact.info.location.detail}
                  </p>
                </div>
              </div>
            </div>

            {/* KakaoTalk */}
            <div className="bg-gradient-to-br from-[#FEE500]/20 to-[#FEE500]/5 rounded-3xl p-8 border border-[#FEE500]/30 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#FEE500] flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-[#3C1E1E]" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="font-bold text-text mb-2">
                    {contact.info.kakao.label}
                  </h3>
                  <p className="text-xl font-bold text-text">
                    {contact.info.kakao.id}
                  </p>
                  <p className="text-sm text-text-muted mt-2">
                    카카오톡으로 빠른 상담이 가능합니다
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
