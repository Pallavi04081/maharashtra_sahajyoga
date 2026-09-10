import Layout from "@/components/Layout";
import { useLocation, Link } from "react-router-dom";
import { ArrowLeft, Clock } from "lucide-react";

const pageTitles: Record<string, string> = {
  "/diwali-puja": "दिवाळी पूजा",
  "/chaitanyarath": "चैतन्यरथ",
  "/maharashtra-sahaj-darshan": "महाराष्ट्र सहज दर्शन",
  "/download": "Download",
  "/newsletter": "माहिती पत्रक",
  "/donations": "Donations",
  "/samiti/state": "राज्य समिती",
  "/samiti/division": "विभागीय समिती",
  "/nirmal-narishakti": "निर्मल नारीशक्ती",
};

const GenericPage = () => {
  const location = useLocation();
  const title = pageTitles[location.pathname] || "Page";

  return (
    <Layout>
      <section className="py-10 md:py-16 bg-gradient-to-b from-section-alt via-background to-background min-h-screen">
        <div className="max-w-6xl mx-auto px-4 lg:px-6">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card/90 backdrop-blur-md shadow-xl px-6 py-16 md:px-10 md:py-24 text-center">
            <div className="absolute -top-24 -right-10 w-64 h-64 bg-gradient-to-br from-primary/40 via-amber-300/60 to-orange-400/40 blur-3xl opacity-80 pointer-events-none" />
            <div className="absolute -bottom-20 -left-10 w-56 h-56 bg-gradient-to-tr from-primary/25 via-amber-200/40 to-orange-300/30 blur-3xl opacity-80 pointer-events-none" />

            <div className="relative z-10 max-w-xl mx-auto">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold font-devanagari text-foreground mb-4">{title}</h1>
              <div className="section-divider mx-auto mb-6" />
              <p className="text-muted-foreground font-devanagari mb-2">
                हे पृष्ठ लवकरच अद्ययावत केले जाईल.
              </p>
              <p className="text-muted-foreground text-sm mb-8">
                This page will be updated soon. Please visit later.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 gradient-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 glow-shadow text-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                मुख्यपृष्ठावर जा
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default GenericPage;
