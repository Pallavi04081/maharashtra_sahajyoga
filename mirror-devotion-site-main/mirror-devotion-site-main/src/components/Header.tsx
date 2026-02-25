import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const navItems = [
  { label: "दिवाळी पूजा", href: "/diwali-puja" },
  {
    label: "समिती",
    href: "#",
    children: [
      { label: "राज्य समिती", href: "/samiti/state" },
      { label: "विभागीय समिती", href: "/samiti/division" },
    ],
  },
  { label: "चैतन्यरथ", href: "/chaitanyarath" },
  { label: "महाराष्ट्र सहज दर्शन", href: "/maharashtra-sahaj-darshan" },
  { label: "Download", href: "/download" },
  { label: "माहिती पत्रक", href: "/newsletter" },
  { label: "संपर्क", href: "/contact" },
  { label: "Donations", href: "/donations" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-lg"
          : "bg-card shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-6 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <div className="h-12 w-12 rounded-2xl overflow-hidden border-2 border-primary/20 bg-white group-hover:border-primary/50 transition-colors shadow-sm">
            <img
              src="/images/sahajyoga-meditation-logo.png"
              alt="Sahajayoga Meditation Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="hidden sm:block">
            <span className="font-devanagari font-bold text-lg text-foreground leading-tight block">
              महाराष्ट्र राज्य सहजयोग
            </span>
            <span className="text-[10px] text-muted-foreground tracking-wider uppercase">
              Maharashtra Sahajayoga
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-0.5">
          {navItems.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button className="flex items-center gap-1 px-3 py-2 text-[13px] font-medium text-foreground hover:text-primary transition-colors font-devanagari rounded-md hover:bg-primary/5">
                  {item.label}
                  <ChevronDown className="h-3 w-3" />
                </button>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 bg-card shadow-xl rounded-lg border border-border py-2 min-w-[200px] animate-fade-in">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.href}
                        className="block px-4 py-2.5 text-sm text-foreground hover:bg-primary/5 hover:text-primary font-devanagari transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className={`px-3 py-2 text-[13px] font-medium transition-colors font-devanagari rounded-md ${
                  location.pathname === item.href
                    ? "text-primary bg-primary/10"
                    : "text-foreground hover:text-primary hover:bg-primary/5"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Quick Donation Button */}
        <a
          href="#"
          className="hidden xl:inline-flex items-center px-5 py-2.5 gradient-primary text-primary-foreground rounded-lg text-sm font-semibold hover:shadow-lg hover:scale-[1.02] transition-all duration-200 glow-shadow"
        >
          QUICK Donation
        </a>

        {/* Mobile toggle */}
        <button
          className="xl:hidden p-2 text-foreground hover:text-primary transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-border bg-card animate-fade-in">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <span className="block px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider font-devanagari">
                    {item.label}
                  </span>
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.href}
                      className="block px-6 py-2.5 text-sm text-foreground hover:text-primary hover:bg-primary/5 rounded-md font-devanagari transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`block px-3 py-2.5 text-sm font-medium rounded-md font-devanagari transition-colors ${
                    location.pathname === item.href
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:text-primary hover:bg-primary/5"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
            <a
              href="#"
              className="mt-3 text-center px-6 py-3 gradient-primary text-primary-foreground rounded-lg text-sm font-semibold"
            >
              QUICK Donation
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
