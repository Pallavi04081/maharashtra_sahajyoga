import { Facebook, Youtube, ArrowUp, Heart, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-footer text-footer-foreground">
      {/* Top decorative bar */}
      <div className="h-1 gradient-primary" />

      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/sahajyoga_meditation_logo.jpg"
                alt="Sahajayoga Meditation Logo"
                className="h-11 w-11 rounded-full bg-footer-foreground/5 object-contain"
              />
              <span className="font-devanagari font-bold text-lg text-footer-foreground">
                महाराष्ट्र राज्य सहजयोग
              </span>
            </div>
            <p className="text-sm text-footer-foreground/70 leading-relaxed max-w-sm">
              सहज योगाच्या प्रणेत्या श्रीमाताजी निर्मला देवी यांनी स्थापन केलेला ध्यान मार्ग.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://www.facebook.com/maharashtrasahajayoga"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-footer-foreground/10 hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.youtube.com/@MaharashtraSahajayoga"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-footer-foreground/10 hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-footer-foreground mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <div className="space-y-2.5">
              {[
                { label: "मुख्यपृष्ठ", href: "/" },
                { label: "आगामी कार्यक्रम", href: "/agami-karyakram" },
                { label: "समिती", href: "/samiti/state" },
                { label: "Download", href: "/download" },
                { label: "माहिती पत्रक", href: "/newsletter" },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block text-sm text-footer-foreground/70 hover:text-primary transition-colors font-devanagari"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-footer-foreground mb-4 text-sm uppercase tracking-wider">
              संपर्क
            </h4>
            <div className="space-y-3 text-sm text-footer-foreground/70">
              <Link
                to="/contact"
                className="flex items-center gap-2.5 hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                संपर्क साधा
              </Link>
              <a
                href="tel:18002700800"
                className="flex items-center gap-2.5 hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                1800 2700 800
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-footer-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-footer-foreground/50">
            Copyright © 2026 महाराष्ट्र सहजयोग. All rights reserved.
          </p>
          <p className="text-xs text-footer-foreground/50 flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-primary" /> for Sahaja Yoga
          </p>
        </div>
      </div>

      {/* Scroll to top */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 gradient-primary text-primary-foreground p-3 rounded-full shadow-xl hover:scale-110 transition-transform z-40 glow-shadow"
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </footer>
  );
};

export default Footer;
