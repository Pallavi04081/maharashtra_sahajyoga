import Layout from "@/components/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Calendar, MapPin } from "lucide-react";

type RouteStop = {
  location: string;
  days: number;
  dateRange: string;
};

type RouteSection = {
  title: string;
  duration: string;
  dateRange: string;
  stops: RouteStop[];
};

const vidarbhaRoute: RouteSection = {
  title: "विदर्भ विभाग चैतन्यरथ मार्ग",
  duration: "73 दिवस",
  dateRange: "2 एप्रिल – 13 जून 2022",
  stops: [
    { location: "भंडारा", days: 7, dateRange: "2 एप्रिल – 8 एप्रिल" },
    { location: "गोंदिया", days: 6, dateRange: "9 एप्रिल – 14 एप्रिल" },
    { location: "गडचिरोली", days: 7, dateRange: "15 एप्रिल – 21 एप्रिल" },
    { location: "चंद्रपूर", days: 9, dateRange: "22 एप्रिल – 30 एप्रिल" },
    { location: "वणी आणि यवतमाळ", days: 8, dateRange: "1 मे – 8 मे" },
    { location: "वर्धा, नागपूर", days: 9, dateRange: "9 मे – 17 मे" },
    { location: "अमरावती", days: 10, dateRange: "18 मे – 27 मे" },
    { location: "अकोला आणि वाशिम", days: 9, dateRange: "28 मे – 5 जून" },
    { location: "बुलढाणा", days: 8, dateRange: "6 जून – 13 जून" },
  ],
};

const marathwadaRoute: RouteSection = {
  title: "मराठवाडा आणि उत्तर महाराष्ट्र चैतन्यरथ मार्ग",
  duration: "66 दिवस",
  dateRange: "2 एप्रिल – 6 जून 2022",
  stops: [
    { location: "अहमदनगर", days: 6, dateRange: "2 एप्रिल – 7 एप्रिल" },
    { location: "बीड", days: 7, dateRange: "8 एप्रिल – 14 एप्रिल" },
    { location: "उस्मानाबाद", days: 3, dateRange: "15 एप्रिल – 17 एप्रिल" },
    { location: "लातूर", days: 10, dateRange: "18 एप्रिल – 27 एप्रिल" },
    { location: "नांदेड", days: 4, dateRange: "28 एप्रिल – 1 मे" },
    { location: "हिंगोली", days: 4, dateRange: "2 मे – 5 मे" },
    { location: "परभणी", days: 3, dateRange: "6 मे – 8 मे" },
    { location: "जालना", days: 3, dateRange: "9 मे – 11 मे" },
    { location: "औरंगाबाद", days: 4, dateRange: "12 मे – 15 मे" },
    { location: "जळगाव", days: 4, dateRange: "16 मे – 19 मे" },
    { location: "नंदुरबार", days: 4, dateRange: "20 मे – 23 मे" },
    { location: "धुळे", days: 4, dateRange: "24 मे – 27 मे" },
    { location: "नाशिक", days: 7, dateRange: "28 मे – 6 जून" },
  ],
};

const westernRoute: RouteSection = {
  title: "पश्चिम महाराष्ट्र आणि कोंकण चैतन्यरथ मार्ग",
  duration: "79 दिवस",
  dateRange: "2 एप्रिल – 19 जून 2022",
  stops: [
    { location: "पुणे", days: 11, dateRange: "2 एप्रिल – 12 एप्रिल" },
    { location: "रायगड", days: 8, dateRange: "13 एप्रिल – 20 एप्रिल" },
    { location: "रत्नागिरी", days: 8, dateRange: "21 एप्रिल – 28 एप्रिल" },
    { location: "सिंधुदुर्ग", days: 4, dateRange: "29 एप्रिल – 2 मे" },
    { location: "कोल्हापूर", days: 10, dateRange: "3 मे – 12 मे" },
    { location: "सांगली", days: 8, dateRange: "13 मे – 20 मे" },
    { location: "सातारा", days: 10, dateRange: "21 मे – 30 मे" },
    { location: "बारामती/इंदापूर", days: 5, dateRange: "31 मे – 4 जून" },
    { location: "सोलापूर", days: 15, dateRange: "5 जून – 19 जून" },
  ],
};

const allRoutes: RouteSection[] = [vidarbhaRoute, marathwadaRoute, westernRoute];

/** Timeline row: dot on line + location, days, dates — no card box */
const RouteTimelineItem = ({ stop, index, isLast }: { stop: RouteStop; index: number; isLast: boolean }) => (
  <div className="relative flex gap-4 pb-8 last:pb-0">
    {/* Vertical line (between dots) */}
    {!isLast && (
      <div
        className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-gradient-to-b from-primary/60 to-primary/20 -translate-x-px"
        aria-hidden
      />
    )}
    {/* Node */}
    <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background text-primary font-semibold text-xs">
      {index + 1}
    </div>
    {/* Content — no card, just text and inline badge */}
    <div className="min-w-0 flex-1 pt-0.5">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-devanagari font-semibold text-foreground text-base">
          {stop.location}
        </span>
        <span className="font-devanagari text-xs font-medium text-primary/90">
          {stop.days} दिवस
        </span>
      </div>
      <div className="mt-1 flex items-center gap-1.5 font-devanagari text-sm text-muted-foreground">
        <Calendar className="h-3.5 w-3.5 shrink-0 text-primary/60" />
        <span>{stop.dateRange}</span>
      </div>
    </div>
  </div>
);

const COVER_IMAGE = "/images/large_webp_IMG0006a.jpeg";

const ChaitanyarathPage = () => {
  return (
    <Layout>
      {/* Hero cover (same style as Diwali Puja tab) */}
      <section className="relative w-full overflow-hidden">
        <div className="relative h-[45vh] md:h-[60vh] lg:h-[70vh] w-full">
          <img
            src={COVER_IMAGE}
            alt="महाराष्ट्र चैतन्य रथ प्रचार प्रसार मोहिम"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Lighter overlay: dark only at bottom for text readability, rest of image stays visible */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-900/30 via-transparent to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 lg:p-16">
            <div className="max-w-6xl mx-auto">
              <div className="max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-100/90 px-3 py-1 text-xs md:text-sm font-medium text-amber-900 shadow-sm">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="font-devanagari">महाराष्ट्र चैतन्य रथ प्रचार प्रसार मोहिम</span>
                </div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold font-devanagari text-card leading-tight">
                  श्री माताजी निर्मला देवी जन्मशताब्दी वर्ष प्रचार कार्यक्रम
                  <span className="block text-sm md:text-base lg:text-lg font-normal text-card/80 mt-1 tracking-wide">
                    (2 एप्रिल 2022 पासून)
                  </span>
                </h1>
                <p className="text-sm md:text-base text-card/80 font-devanagari max-w-xl">
                  2 एप्रिल 2022 पासून सुरु होणाऱ्या महाराष्ट्र चैतन्य रथ प्रचार प्रसार मोहिम चे
                  नियोजन खालील प्रमाणे.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content below hero */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-orange-50/70 via-background to-background">
        <div className="max-w-3xl mx-auto px-2 lg:px-4 space-y-8">
          {/* Intro */}
          <div className="text-center space-y-2">
            <p className="text-sm md:text-base text-muted-foreground font-devanagari">
              जय श्री माताजी,
            </p>
          </div>

          {/* Journey stats */}
          <div className="grid grid-cols-3 gap-3 md:gap-4 rounded-2xl border border-border bg-card/90 backdrop-blur-md shadow-lg px-4 py-5 md:px-6 md:py-6">
            {[
              { value: allRoutes.length, label: "विभागीय मार्ग" },
              {
                value: allRoutes.reduce((sum, r) => sum + r.stops.length, 0),
                label: "जिल्हे",
              },
              {
                value: allRoutes.reduce(
                  (sum, r) => sum + r.stops.reduce((s, stop) => s + stop.days, 0),
                  0
                ),
                label: "एकूण दिवस",
              },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-gradient font-devanagari">{stat.value}</p>
                <p className="text-[11px] md:text-xs text-muted-foreground font-devanagari mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Route sections — collapsible timeline */}
          <Accordion type="single" collapsible className="space-y-3 w-full">
            {allRoutes.map((section, sectionIndex) => (
              <AccordionItem
                key={section.title}
                value={`route-${sectionIndex}`}
                className="rounded-xl border border-border/60 bg-card/60 overflow-hidden data-[state=open]:bg-card/80 transition-colors"
              >
                <AccordionTrigger className="px-4 md:px-5 py-4 md:py-4 hover:no-underline hover:bg-primary/5">
                  <span className="flex flex-wrap items-center gap-2 md:gap-3 text-left">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden />
                    <span className="font-devanagari font-semibold text-foreground text-base md:text-lg">
                      {section.title}
                    </span>
                    <span className="font-devanagari text-sm text-muted-foreground">
                      ({section.duration}) {section.dateRange}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-4 md:px-5 pb-4 pt-0">
                  <div className="rounded-lg border border-border/40 bg-background/50 px-4 py-5 md:px-5 md:py-5">
                    {section.stops.map((stop, index) => (
                      <RouteTimelineItem
                        key={`${section.title}-${stop.location}`}
                        stop={stop}
                        index={index}
                        isLast={index === section.stops.length - 1}
                      />
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </Layout>
  );
};

export default ChaitanyarathPage;
