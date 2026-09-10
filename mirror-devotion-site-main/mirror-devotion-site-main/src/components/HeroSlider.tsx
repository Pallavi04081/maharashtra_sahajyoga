import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

interface Slide {
  image: string;
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string; internal?: boolean };
}

const slides: Slide[] = [
  {
    image: "/images/banner-hero.jpg",
    eyebrow: "सहज योग ध्यान मार्ग",
    title: "महाराष्ट्र राज्य सहजयोग",
    description: "श्री माताजी निर्मला देवी यांनी स्थापन केलेला सहज योग ध्यान मार्ग",
    primaryCta: { label: "अधिक जाणून घ्या", href: "#about" },
  },
  {
    image: "/images/mahalakshmipuja_1984_kolhapur.jpg",
    eyebrow: "आंतरराष्ट्रीय दिवाळी पूजा २०२६",
    title: "श्री महालक्ष्मी दिवाळी पूजा",
    description: "चैतन्यमय सान्निध्यात दिवाळी, सहजी विवाह व श्री महालक्ष्मी पूजेचा त्रिदिवसीय योगमहोत्सव",
    primaryCta: { label: "पूजा तपशील पहा", href: "/diwali-puja", internal: true },
  },
  {
    image: "/images/pratishthanpune.jpg",
    eyebrow: "सहजयोग ध्यान केंद्रे",
    title: "आपल्या जवळचे केंद्र शोधा",
    description: "महाराष्ट्रभर सर्वत्र मोफत सहज योग ध्यान केंद्रांमध्ये सहभागी व्हा",
    primaryCta: { label: "केंद्र शोधा", href: "#centers", internal: true },
  },
];

const HeroSlider = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => setActive((index + slides.length) % slides.length);

  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative h-[56vh] md:h-[70vh] lg:h-[82vh] w-full">
        {slides.map((slide, i) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              i === active ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
            aria-hidden={i !== active}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover scale-105"
              style={{
                animation: i === active ? "hero-zoom 8s ease-out forwards" : undefined,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/25 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/50 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16">
              <div className="max-w-7xl mx-auto">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-card/15 backdrop-blur-sm border border-card/30 px-4 py-1.5 text-xs md:text-sm font-medium text-card mb-4 font-devanagari">
                    {slide.eyebrow}
                  </div>
                  <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold font-devanagari text-card mb-4 leading-tight text-balance">
                    {slide.title}
                  </h1>
                  <p className="text-sm md:text-lg text-card/85 leading-relaxed mb-7 max-w-md font-devanagari">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    {slide.primaryCta.internal ? (
                      <Link
                        to={slide.primaryCta.href}
                        className="inline-flex items-center gap-2 gradient-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 glow-shadow"
                      >
                        {slide.primaryCta.label}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    ) : (
                      <a
                        href={slide.primaryCta.href}
                        className="inline-flex items-center gap-2 gradient-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 glow-shadow"
                      >
                        {slide.primaryCta.label}
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    )}
                    <Link
                      to="/agami-karyakram"
                      className="inline-flex items-center gap-2 bg-card/10 backdrop-blur-sm border border-card/30 text-card px-6 py-3 rounded-xl font-semibold text-sm hover:bg-card/20 transition-all duration-200"
                    >
                      <MapPin className="h-4 w-4" />
                      आगामी कार्यक्रम
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slide controls */}
        <button
          onClick={() => goTo(active - 1)}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 items-center justify-center h-10 w-10 rounded-full bg-card/15 backdrop-blur-sm border border-card/30 text-card hover:bg-card/30 transition-colors"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => goTo(active + 1)}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 items-center justify-center h-10 w-10 rounded-full bg-card/15 backdrop-blur-sm border border-card/30 text-card hover:bg-card/30 transition-colors"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Dot indicators */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-8 bg-card" : "w-4 bg-card/40 hover:bg-card/70"
              }`}
            />
          ))}
        </div>

        {/* Scroll cue */}
        <div className="hidden md:flex absolute bottom-6 right-8 z-20 items-center gap-2 text-card/70 animate-bounce">
          <ChevronDown className="h-5 w-5" />
        </div>
      </div>

      <style>{`
        @keyframes hero-zoom {
          from { transform: scale(1.08); }
          to { transform: scale(1); }
        }
      `}</style>
    </section>
  );
};

export default HeroSlider;
