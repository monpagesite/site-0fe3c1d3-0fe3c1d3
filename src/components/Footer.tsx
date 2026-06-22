import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const Footer: React.FC = () => {
  const { footer } = siteContent;

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-text text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white font-black text-lg">빛</span>
              </div>
              <span className="text-xl font-bold">{footer.about.title}</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
              {footer.about.description}
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href={`tel:${footer.contact.phone}`}
                className="flex items-center gap-3 text-gray-400 hover:text-primary transition-colors"
              >
                <Phone className="w-5 h-5" strokeWidth={2} />
                <span className="font-semibold">{footer.contact.phone}</span>
              </a>
              <a
                href={`mailto:${footer.contact.email}`}
                className="flex items-center gap-3 text-gray-400 hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5" strokeWidth={2} />
                <span>{footer.contact.email}</span>
              </a>
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" strokeWidth={2} />
                <span className="leading-relaxed">{footer.contact.address}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">{footer.links.quick.title}</h3>
            <ul className="space-y-3">
              {footer.links.quick.items.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">{footer.links.info.title}</h3>
            <ul className="space-y-3">
              {footer.links.info.items.map((item, index) => (
                <li key={index} className="text-gray-400">
                  <span className="text-sm font-medium text-white">
                    {item.label}
                  </span>
                  <br />
                  <span className="text-sm">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <div className="text-center md:text-left">
              <p className="mb-1">{footer.copyright}</p>
              <p className="text-xs">{footer.business}</p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {footer.social.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors text-sm font-medium"
                  aria-label={social.label}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
