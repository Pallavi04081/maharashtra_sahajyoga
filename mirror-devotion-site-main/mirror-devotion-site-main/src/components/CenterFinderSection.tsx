import { MapPin, Search } from "lucide-react";

const CenterFinderSection = () => (
  <section id="centers" className="relative py-20 bg-background overflow-hidden scroll-mt-20">
    <div className="absolute top-1/2 -right-24 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-secondary/10 via-primary/10 to-transparent blur-3xl pointer-events-none" />
    <div className="max-w-6xl mx-auto px-4 lg:px-6 relative">
      <div className="text-center mb-10">
        <div className="section-divider mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Find Sahajayoga Center Near You
        </h2>
        <h3 className="text-3xl md:text-4xl font-bold font-devanagari text-foreground mb-4">
          सहज योग ध्यान केंद्रे
        </h3>
        <p className="text-muted-foreground text-sm max-w-lg mx-auto">
          Sahaja Yoga Meditation Centers across Maharashtra
        </p>
      </div>

      <div className="rounded-2xl overflow-hidden shadow-2xl border border-border relative">
        {/* Map badge */}
        <div className="absolute top-4 left-4 z-10 bg-card/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md flex items-center gap-2">
          <Search className="h-4 w-4 text-primary" />
          <span className="text-xs font-medium text-foreground">Explore Centers</span>
        </div>

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7567840.671!2d73.0!3d19.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcfc41e9c9cd6f9%3A0x8c3f5c14d6e1a6!2sMaharashtra!5e0!3m2!1sen!2sin!4v1706000000000"
          width="100%"
          height="480"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Sahaja Yoga Centers Map"
        />
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 text-muted-foreground">
        <MapPin className="h-5 w-5 text-primary" />
        <span className="text-sm">Click on map markers to find centers near you</span>
      </div>
    </div>
  </section>
);

export default CenterFinderSection;
