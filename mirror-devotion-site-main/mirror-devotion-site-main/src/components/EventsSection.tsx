import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Calendar, MapPin } from "lucide-react";

interface EventData {
  title: string;
  location: string;
  images: string[];
  circularLink: string;
}

const events: EventData[] = [
  {
    title: "कोंकण आणि पश्चिम महाराष्ट्र विभागस्तरीय श्री शिव पूजा २०२६",
    location: "वावेदिवाळी, रायगड - महाराष्ट्र",
    images: [
      "https://maharashtrasahajayoga.org/wp-content/uploads/2025/12/%E0%A4%95%E0%A5%8B%E0%A4%82%E0%A4%95%E0%A4%A3-%E0%A4%86%E0%A4%A3%E0%A4%BF-%E0%A4%AA%E0%A4%B6%E0%A5%8D%E0%A4%9A%E0%A4%BF%E0%A4%AE-%E0%A4%AE%E0%A4%B9%E0%A4%BE%E0%A4%B0%E0%A4%BE%E0%A4%B7%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0-%E0%A4%B5%E0%A4%BF%E0%A4%AD%E0%A4%BE%E0%A4%97%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A4%B0%E0%A5%80%E0%A4%AF-%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%B6%E0%A4%BF%E0%A4%B5-%E0%A4%AA%E0%A5%82%E0%A4%9C%E0%A4%BE-%E0%A5%A8%E0%A5%A6%E0%A5%A8%E0%A5%AC-1-768x432.png",
      "https://maharashtrasahajayoga.org/wp-content/uploads/2025/12/%E0%A4%95%E0%A5%8B%E0%A4%82%E0%A4%95%E0%A4%A3-%E0%A4%86%E0%A4%A3%E0%A4%BF-%E0%A4%AA%E0%A4%B6%E0%A5%8D%E0%A4%9A%E0%A4%BF%E0%A4%AE-%E0%A4%AE%E0%A4%B9%E0%A4%BE%E0%A4%B0%E0%A4%BE%E0%A4%B7%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0-%E0%A4%B5%E0%A4%BF%E0%A4%AD%E0%A4%BE%E0%A4%97%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A4%B0%E0%A5%80%E0%A4%AF-%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%B6%E0%A4%BF%E0%A4%B5-%E0%A4%AA%E0%A5%82%E0%A4%9C%E0%A4%BE-%E0%A5%A8%E0%A5%A6%E0%A5%A8%E0%A5%AC-2-768x432.png",
    ],
    circularLink: "https://drive.google.com/drive/folders/1cIZseimVECOpZIIdCbS8HgCyCI-Ltxso",
  },
  {
    title: "विदर्भ स्तरीय (अकोला जिल्हा) श्री महाशिवरात्री पूजा २०२६",
    location: "पंजाबराव देशमुख कृषी विद्यापीठ क्रीडांगण, अकोला",
    images: [
      "https://maharashtrasahajayoga.org/wp-content/uploads/2025/12/Copy-of-%E0%A4%95%E0%A5%8B%E0%A4%82%E0%A4%95%E0%A4%A3-%E0%A4%86%E0%A4%A3%E0%A4%BF-%E0%A4%AA%E0%A4%B6%E0%A5%8D%E0%A4%9A%E0%A4%BF%E0%A4%AE-%E0%A4%AE%E0%A4%B9%E0%A4%BE%E0%A4%B0%E0%A4%BE%E0%A4%B7%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0-%E0%A4%B5%E0%A4%BF%E0%A4%AD%E0%A4%BE%E0%A4%97%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A4%B0%E0%A5%80%E0%A4%AF-%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%B6%E0%A4%BF%E0%A4%B5-%E0%A4%AA%E0%A5%82%E0%A4%9C%E0%A4%BE-%E0%A5%A8%E0%A5%A6%E0%A5%A8%E0%A5%AC-1-768x432.png",
      "https://maharashtrasahajayoga.org/wp-content/uploads/2025/12/Copy-of-%E0%A4%95%E0%A5%8B%E0%A4%82%E0%A4%95%E0%A4%A3-%E0%A4%86%E0%A4%A3%E0%A4%BF-%E0%A4%AA%E0%A4%B6%E0%A5%8D%E0%A4%9A%E0%A4%BF%E0%A4%AE-%E0%A4%AE%E0%A4%B9%E0%A4%BE%E0%A4%B0%E0%A4%BE%E0%A4%B7%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0-%E0%A4%B5%E0%A4%BF%E0%A4%AD%E0%A4%BE%E0%A4%97%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A4%B0%E0%A5%80%E0%A4%AF-%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%B6%E0%A4%BF%E0%A4%B5-%E0%A4%AA%E0%A5%82%E0%A4%9C%E0%A4%BE-%E0%A5%A8%E0%A5%A6%E0%A5%A8%E0%A5%AC-768x432.png",
    ],
    circularLink: "https://drive.google.com/drive/folders/11MUTNvgS0lunW1QU89pGv-oVqGmS-W66",
  },
  {
    title: "मराठवाडा स्तरीय (परळी वैजनाथ तालुका) श्री शिव पूजा २०२६",
    location: "रत्नेश्वरी मंगलकार्यालय, परळी वैजनाथ, जिल्हा बीड",
    images: [
      "https://maharashtrasahajayoga.org/wp-content/uploads/2026/01/2-768x432.png",
      "https://maharashtrasahajayoga.org/wp-content/uploads/2026/01/1-768x432.png",
    ],
    circularLink: "https://drive.google.com/file/d/11XsS4UytK0GWbCRvc6gISgra-zelTZbB/view?usp=sharing",
  },
];

const EventCard = ({ event }: { event: EventData }) => {
  const [imgIdx, setImgIdx] = useState(0);

  return (
    <div className="bg-card rounded-xl overflow-hidden border border-border card-hover shadow-sm">
      {/* Image slider */}
      <div className="relative aspect-video">
        <img
          src={event.images[imgIdx]}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />

        {event.images.length > 1 && (
          <>
            <button
              onClick={() => setImgIdx((p) => (p - 1 + event.images.length) % event.images.length)}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-card/80 backdrop-blur-sm rounded-full p-1.5 hover:bg-card transition-colors"
            >
              <ChevronLeft className="h-4 w-4 text-foreground" />
            </button>
            <button
              onClick={() => setImgIdx((p) => (p + 1) % event.images.length)}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-card/80 backdrop-blur-sm rounded-full p-1.5 hover:bg-card transition-colors"
            >
              <ChevronRight className="h-4 w-4 text-foreground" />
            </button>
          </>
        )}

        {/* Dots indicator */}
        {event.images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
            {event.images.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === imgIdx ? "bg-card w-6" : "bg-card/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-devanagari font-bold text-foreground mb-3 text-sm leading-snug line-clamp-2">
          {event.title}
        </h3>
        <div className="flex items-start gap-2 mb-4">
          <MapPin className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
          <p className="text-muted-foreground text-xs font-devanagari">{event.location}</p>
        </div>
        <a
          href={event.circularLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
        >
          <Calendar className="h-3.5 w-3.5" />
          Download Circular
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
};

const EventsSection = () => (
  <section id="events" className="py-20 gradient-section">
    <div className="max-w-6xl mx-auto px-4 lg:px-6">
      <div className="text-center mb-12">
        <div className="section-divider mx-auto mb-4" />
        <h2 className="text-3xl md:text-4xl font-bold font-devanagari text-foreground mb-3">
          आगामी कार्यक्रम
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Upcoming Events & Programs
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event, i) => (
          <EventCard key={i} event={event} />
        ))}
      </div>
    </div>
  </section>
);

export default EventsSection;
