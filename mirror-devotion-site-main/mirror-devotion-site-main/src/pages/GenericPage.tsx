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
};

const GenericPage = () => {
  const location = useLocation();
  const title = pageTitles[location.pathname] || "Page";

  return (
    <Layout>
      <section className="py-20 min-h-[60vh] flex items-center">
        <div className="max-w-xl mx-auto px-4 text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Clock className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold font-devanagari text-foreground mb-4">{title}</h1>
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
      </section>
    </Layout>
  );
};

export default GenericPage;
