import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const navItems = [
  { label: "दिवाळी पूजा", href: "/diwali-puja" },
  { label: "आगामी कार्यक्रम", href: "/agami-karyakram" },
  { label: "चैतन्यरथ", href: "/chaitanyarath" },
  { label: "निर्मल नारीशक्ती", href: "/nirmal-narishakti" },
  {
    label: "समिती",
    href: "#",
    children: [
      { label: "राज्य समिती", href: "/samiti/state" },
      { label: "विभागीय समिती", href: "/samiti/division" },
    ],
  },
  {
    label: "चॅनेल्स",
    href: "#",
    children: [
      { label: "NSYS Maharashtra", href: "/nsys-maharashtra" },
      { label: "Maharashtra Sahajyoga", href: "/maharashtra-sahajyoga" },
      { label: "महाराष्ट्र सहज दर्शन", href: "/maharashtra-sahaj-darshan" },
    ],
  },
  {
    label: "संसाधने",
    href: "#",
    children: [
      { label: "Download", href: "/download" },
      { label: "माहिती पत्रक", href: "/newsletter" },
    ],
  },
  { label: "संपर्क", href: "/contact" },
  {
    label: "Donations",
    href: "https://donate.maharashtrasahajayoga.org/",
    external: true,
  },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-card/95 backdrop-blur-md shadow-md border-b border-border/80"
        : "bg-card border-b border-border/50"
        }`}
    >
      <div className="mx-auto max-w-[1600px] px-3 lg:px-6 flex items-center justify-between gap-3 h-[68px]">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="h-10 w-10 lg:h-11 lg:w-11 rounded-2xl overflow-hidden border border-primary/20 bg-white group-hover:border-primary/50 transition-colors shadow-sm">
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
        <nav className="hidden xl:flex items-center gap-0.5">
          {navItems.map((item) => {
            const isActive =
              item.href !== "#" &&
              !item.external &&
              location.pathname === item.href;
            const isGroupActive =
              item.children?.some((c) => location.pathname === c.href) ?? false;
            const isDonations = item.label === "Donations";

            if (item.children) {
              const isOpen = openDropdown === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    className={`flex items-center gap-1 px-2.5 py-2 text-[13px] font-medium transition-colors font-devanagari rounded-full whitespace-nowrap ${isGroupActive
                      ? "text-primary bg-primary/10"
                      : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                      }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="absolute top-full left-0 pt-2 animate-fade-in">
                      <div className="bg-card shadow-xl rounded-xl border border-border py-2 min-w-[220px]">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            to={child.href}
                            className={`block px-4 py-2.5 text-sm font-devanagari transition-colors ${location.pathname === child.href
                              ? "text-primary bg-primary/5"
                              : "text-foreground/90 hover:bg-primary/5 hover:text-primary"
                              }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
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
                  className={`ml-1.5 px-4 py-2 text-[13px] font-semibold transition-all font-devanagari rounded-full whitespace-nowrap ${isDonations
                    ? "gradient-primary text-primary-foreground shadow-sm hover:shadow-md hover:-translate-y-px"
                    : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                    }`}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                to={item.href}
                className={`px-2.5 py-2 text-[13px] font-medium transition-all font-devanagari rounded-full whitespace-nowrap ${isActive
                  ? "text-primary bg-primary/10"
                  : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile toggle */}
        <button
          className="xl:hidden p-2 -mr-2 text-foreground hover:text-primary transition-colors shrink-0"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-border bg-card animate-fade-in max-h-[calc(100vh-68px)] overflow-y-auto">
          <nav className="flex flex-col px-3 py-3 gap-0.5">
            {navItems.map((item) => {
              const isDonations = item.label === "Donations";

              if (item.children) {
                const isExpanded = mobileExpanded === item.label;
                return (
                  <div key={item.label}>
                    <button
                      className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-semibold text-foreground/90 rounded-md font-devanagari"
                      onClick={() =>
                        setMobileExpanded(isExpanded ? null : item.label)
                      }
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                      />
                    </button>
                    {isExpanded && (
                      <div className="pb-1">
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
                    className={`block px-3 py-2.5 text-sm font-semibold rounded-md font-devanagari transition-colors ${isDonations
                      ? "gradient-primary text-primary-foreground text-center mt-2"
                      : "text-foreground hover:text-primary hover:bg-primary/5"
                      }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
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
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
