import Layout from "@/components/Layout";
import EventsSection from "@/components/EventsSection";
import { CalendarRange } from "lucide-react";

const AgamiKaryakramPage = () => {
  return (
    <Layout>
      <section className="py-10 md:py-16 bg-gradient-to-b from-section-alt via-background to-background min-h-screen">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 space-y-10 md:space-y-12">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card/90 backdrop-blur-md shadow-xl px-6 py-7 md:px-10 md:py-9">
            <div className="absolute -top-24 -right-10 w-64 h-64 bg-gradient-to-br from-primary/40 via-amber-300/60 to-orange-400/40 blur-3xl opacity-80 pointer-events-none" />
            <div className="absolute -bottom-20 -left-10 w-56 h-56 bg-gradient-to-tr from-primary/25 via-amber-200/40 to-orange-300/30 blur-3xl opacity-80 pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-3 md:space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
                  <CalendarRange className="h-3.5 w-3.5" />
                  <span className="font-devanagari">महाराष्ट्र सहजयोग · Upcoming Events</span>
                </div>
                <h1 className="text-2xl md:text-3xl lg:text-[32px] font-bold tracking-tight font-devanagari text-foreground">
                  आगामी कार्यक्रम
                </h1>
                <p className="text-sm md:text-base text-muted-foreground font-devanagari">
                  महाराष्ट्र राज्य सहजयोगतर्फे आयोजित होणारे प्रमुख सामूहिक कार्यक्रम, पूजा आणि
                  सभांचे विवरण येथे पाहू शकता. अधिक माहितीसाठी कार्यक्रमांचे सर्क्युलर डाउनलोड करा.
                </p>
              </div>
            </div>
          </div>

          <EventsSection />
        </div>
      </section>
    </Layout>
  );
};

export default AgamiKaryakramPage;

