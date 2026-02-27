import Layout from "@/components/Layout";
import ExamWorkshopBanner from "@/components/ExamWorkshopBanner";
import { GraduationCap } from "lucide-react";

const NsysMaharashtraPage = () => {
  return (
    <Layout>
      <section className="py-10 md:py-16 bg-gradient-to-b from-section-alt via-background to-background min-h-screen">
        <div className="max-w-5xl mx-auto px-4 lg:px-6 space-y-10 md:space-y-12">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card/90 backdrop-blur-md shadow-xl px-6 py-7 md:px-10 md:py-9">
            <div className="absolute -top-24 -right-10 w-64 h-64 bg-gradient-to-br from-primary/40 via-amber-300/60 to-orange-400/40 blur-3xl opacity-80 pointer-events-none" />
            <div className="absolute -bottom-20 -left-10 w-56 h-56 bg-gradient-to-tr from-primary/25 via-amber-200/40 to-orange-300/30 blur-3xl opacity-80 pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-3 md:space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span className="font-devanagari">NSYS Maharashtra</span>
                </div>
                <h1 className="text-2xl md:text-3xl lg:text-[32px] font-bold tracking-tight font-devanagari text-foreground">
                  दहावी, बारावी व इतर परीक्षेच्या विद्यार्थ्यांसाठी
                </h1>
                <p className="text-sm md:text-base text-muted-foreground font-devanagari">
                  विशेष Online कार्यशाळा — Sahajayoga Meditation च्या सहाय्याने अभ्यासावर लक्ष केंद्रीत
                  करणे, ताणमुक्त राहणे आणि परीक्षेत आत्मविश्वासाने बसणे यासाठी NSYS Maharashtra तर्फे ही
                  विशेष कार्यशाळा आयोजित करण्यात आली आहे.
                </p>
              </div>
            </div>
          </div>

          <ExamWorkshopBanner />
        </div>
      </section>
    </Layout>
  );
};

export default NsysMaharashtraPage;

