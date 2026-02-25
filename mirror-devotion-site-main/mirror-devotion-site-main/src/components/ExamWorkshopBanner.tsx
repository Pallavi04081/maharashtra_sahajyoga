import { ExternalLink, Play } from "lucide-react";

const ExamWorkshopBanner = () => (
  <section className="py-16 bg-section-warm">
    <div className="max-w-4xl mx-auto px-4 lg:px-6">
      <div className="bg-card rounded-2xl p-8 md:p-10 shadow-lg border border-border text-center relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 right-0 w-40 h-40 gradient-primary opacity-5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-32 h-32 gradient-primary opacity-5 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 rounded-full mb-4">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
              NSYS Maharashtra
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-bold font-devanagari text-foreground mb-2">
            दहावी, बारावी व इतर परीक्षेच्या विद्यार्थ्यांसाठी
          </h2>
          <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2 font-devanagari">
            विशेष Online कार्यशाळा
          </h3>
          <p className="text-muted-foreground mb-6 text-sm">
            Sahajayoga Meditation — Master Your Mind For Exams
          </p>

          <a
            href="https://www.youtube.com/live/8KnqXA5bOP8?si=2uxoTQIxXiBKgEM0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 gradient-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:shadow-xl hover:scale-[1.02] transition-all duration-200 glow-shadow text-sm"
          >
            <Play className="h-4 w-4" />
            Watch on Youtube
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default ExamWorkshopBanner;
