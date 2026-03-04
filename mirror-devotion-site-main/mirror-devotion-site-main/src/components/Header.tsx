import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const navItems = [
  { label: "दिवाळी पूजा", href: "/diwali-puja" },
  { label: "आगामी कार्यक्रम", href: "/agami-karyakram" },
  { label: "NSYS Maharashtra", href: "/nsys-maharashtra" },
  { label: "Maharashtra Sahajyoga", href: "/maharashtra-sahajyoga" },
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
  {
    label: "Donations",
    href: "https://donate.maharashtrasahajayoga.org/",
    external: true,
  },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled
        ? "bg-card/95 backdrop-blur-md border-border/80 shadow-md"
        : "bg-card/98 border-border/60"
        }`}
    >
      <div className="mx-auto px-2 lg:px-4 flex items-center justify-between h-[64px]">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0 group">
          <div className="h-11 w-11 rounded-2xl overflow-hidden border border-primary/20 bg-white group-hover:border-primary/50 transition-colors shadow-sm">
            <img
              src="/images/sahajyoga_meditation_logo.jpg"
              alt="Sahajyoga Meditation Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="hidden sm:block">
            <span className="font-devanagari font-semibold text-[15px] text-foreground leading-tight block">
              महाराष्ट्र राज्य सहजयोग
            </span>
            <span className="text-[10px] text-muted-foreground tracking-[0.18em] uppercase">
              Maharashtra Sahajayoga
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1 whitespace-nowrap">
          {navItems.map((item) => {
            const isActive =
              item.href !== "#" &&
              !item.external &&
              location.pathname === item.href;

            if (item.children) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button className="flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium text-foreground/90 hover:text-primary transition-colors font-devanagari rounded-full hover:bg-primary/5 whitespace-nowrap">
                    {item.label}
                    <ChevronDown className="h-3 w-3" />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 bg-card shadow-xl rounded-xl border border-border py-2 min-w-[220px] animate-fade-in">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.href}
                          className="block px-4 py-2.5 text-sm text-foreground/90 hover:bg-primary/5 hover:text-primary font-devanagari transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            if (item.external) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-[13px] font-medium transition-all font-devanagari rounded-full whitespace-nowrap text-foreground/80 hover:text-primary hover:bg-primary/5"
                >
                  {item.label}
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                to={item.href}
                className={`px-3 py-1.5 text-[13px] font-medium transition-all font-devanagari rounded-full whitespace-nowrap ${isActive
                  ? "text-primary bg-primary/10 shadow-sm"
                  : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Quick Donation Button */}
        <a
          href="#"
          className="hidden xl:inline-flex items-center px-3.5 py-1.5 rounded-full border border-primary/40 bg-gradient-to-r from-primary to-amber-400 text-primary-foreground text-[12px] font-semibold shadow-sm hover:shadow-md hover:-translate-y-[1px] transition-all duration-200 whitespace-nowrap"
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
              ) : item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-3 py-2.5 text-sm font-medium rounded-md font-devanagari transition-colors text-foreground hover:text-primary hover:bg-primary/5"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`block px-3 py-2.5 text-sm font-medium rounded-md font-devanagari transition-colors ${location.pathname === item.href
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
              className="mt-3 text-center px-6 py-3 gradient-primary text-primary-foreground rounded-full text-sm font-semibold"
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
