import { Link } from "react-router-dom";
import {
  Flame,
  CalendarDays,
  Truck,
  HeartHandshake,
  Users,
  Youtube,
  Download,
  Newspaper,
  ArrowRight,
} from "lucide-react";

const links = [
  {
    label: "दिवाळी पूजा",
    sub: "Diwali Puja",
    href: "/diwali-puja",
    icon: Flame,
    accent: "from-orange-500/15 to-amber-400/15 text-orange-600",
  },
  {
    label: "आगामी कार्यक्रम",
    sub: "Upcoming Events",
    href: "/agami-karyakram",
    icon: CalendarDays,
    accent: "from-primary/15 to-amber-400/15 text-primary",
  },
  {
    label: "चैतन्यरथ",
    sub: "Chaitanyarath",
    href: "/chaitanyarath",
    icon: Truck,
    accent: "from-blue-500/15 to-sky-400/15 text-blue-600",
  },
  {
    label: "निर्मल नारीशक्ती",
    sub: "Nirmal Narishakti",
    href: "/nirmal-narishakti",
    icon: HeartHandshake,
    accent: "from-pink-500/15 to-rose-400/15 text-pink-600",
  },
  {
    label: "समिती",
    sub: "State & Divisional Committee",
    href: "/samiti/state",
    icon: Users,
    accent: "from-violet-500/15 to-purple-400/15 text-violet-600",
  },
  {
    label: "महाराष्ट्र सहज दर्शन",
    sub: "Live streams & videos",
    href: "/maharashtra-sahaj-darshan",
    icon: Youtube,
    accent: "from-red-500/15 to-rose-400/15 text-red-600",
  },
  {
    label: "माहिती पत्रक",
    sub: "Newsletter",
    href: "/newsletter",
    icon: Newspaper,
    accent: "from-teal-500/15 to-emerald-400/15 text-teal-600",
  },
  {
    label: "Download",
    sub: "Resources & PDFs",
    href: "/download",
    icon: Download,
    accent: "from-secondary/15 to-sky-400/15 text-secondary",
  },
];

const ExploreSection = () => (
  <section className="py-20 bg-background">
    <div className="max-w-6xl mx-auto px-4 lg:px-6">
      <div className="text-center mb-12">
        <div className="section-divider mx-auto mb-4" />
        <h2 className="text-3xl md:text-4xl font-bold font-devanagari text-foreground mb-3">
          संपूर्ण संकेतस्थळ पहा
        </h2>
        <p className="text-muted-foreground text-sm max-w-md mx-auto">
          Explore everything Maharashtra Sahajayoga has to offer
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {links.map(({ label, sub, href, icon: Icon, accent }) => (
          <Link
            key={href}
            to={href}
            className="group relative flex flex-col items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:border-primary/40 hover:shadow-lg hover:-translate-y-1 overflow-hidden"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            <div className={`relative inline-flex items-center justify-center rounded-xl bg-gradient-to-br ${accent} p-2.5`}>
              <Icon className="h-5 w-5" />
            </div>
            <div className="relative">
              <h3 className="font-devanagari font-semibold text-sm text-foreground leading-snug">
                {label}
              </h3>
              <p className="text-[11px] text-muted-foreground mt-0.5">{sub}</p>
            </div>
            <ArrowRight className="absolute top-5 right-5 h-4 w-4 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default ExploreSection;
