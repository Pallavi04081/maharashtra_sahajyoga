import Layout from "@/components/Layout";
import { Calendar, MapPin, Flame, Sparkles } from "lucide-react";

const DiwaliPujaPage = () => {
  return (
    <Layout>
      {/* Shri Mahalakshmi Puja hero cover */}
      <section className="relative w-full overflow-hidden">
        <div className="relative h-[55vh] md:h-[60vh] lg:h-[70vh] w-full">
          <img
            src="/images/mahalakshmipuja_1984_kolhapur.jpg"
            alt="श्री महालक्ष्मी पूजा १९८४ कोल्हापूर"
            className="absolute inset-0 w-full h-full object-contain md:object-cover lg:object-content bg-black"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-900/70 via-transparent to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 lg:p-16">
            <div className="max-w-6xl mx-auto">
              <div className="max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-100/90 px-3 py-1 text-xs md:text-sm font-medium text-amber-900 shadow-sm">
                  <Flame className="h-3.5 w-3.5" />
                  <span className="font-devanagari">आंतरराष्ट्रीय दिवाळी पूजा २०२६</span>
                </div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold font-devanagari text-card leading-tight">
                  श्री महालक्ष्मी दिवाळी पूजा
                  <span className="block text-sm md:text-base lg:text-lg font-normal text-card/80 mt-1 tracking-wide">
                    INTERNATIONAL SHRI MAHALAKSHMI PUJA 2026 · NAGPUR
                  </span>
                </h1>
                <p className="text-sm md:text-base text-card/80 font-devanagari max-w-xl">
                  श्री माताजी निर्मळा देवी यांच्या चैतन्यमय सान्निध्यात दिवाळी, सहजी विवाह, सेमिनार व
                  श्री महालक्ष्मी पूजेचा त्रिदिवसीय योगमहोत्सव.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content below hero image */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-orange-50/70 via-background to-background">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 space-y-12">
          {/* Event highlight cards */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-border bg-card/90 backdrop-blur-md shadow-xl p-6 md:p-8 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                <span className="font-devanagari">कार्यक्रम सारांश</span>
              </div>
              <h2 className="text-lg md:text-xl font-semibold font-devanagari text-foreground">
                दिवाळी पूजेचा त्रिदिवसीय योगमहोत्सव
              </h2>
              <p className="text-sm text-muted-foreground font-devanagari leading-relaxed">
                दिवाळीच्या पवित्र पर्वावर, श्री महालक्ष्मी तत्त्वाचे पूजन, हवन, सहजी विवाह व सेमिनार
                यांद्वारे सर्व साधकांना आंतरिक प्रकाश, संतुलन आणि आशीर्वाद प्राप्त करण्याची अद्वितीय
                संधी.
              </p>
            </div>

            <div className="rounded-3xl border border-primary/30 bg-gradient-to-b from-primary/10 via-card to-background shadow-xl p-6 md:p-8 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary-foreground">
                <Calendar className="h-3.5 w-3.5" />
                <span>Dates &amp; Schedule</span>
              </div>
              <p className="text-sm md:text-base font-semibold text-foreground">
                13 – 15 November 2026
              </p>
              <div className="grid grid-cols-3 gap-3 text-center text-xs md:text-sm mt-1">
                <div className="rounded-2xl bg-background/80 border border-primary/30 px-2.5 py-3 flex flex-col gap-1 justify-center">
                  <p className="font-semibold">13 / 11 / 2026</p>
                  <p className="font-devanagari text-[11px] md:text-xs text-muted-foreground">
                    हवन विधी
                  </p>
                </div>
                <div className="rounded-2xl bg-amber-50/90 border border-amber-300/60 px-2.5 py-3 flex flex-col gap-1 justify-center">
                  <p className="font-semibold">14 / 11 / 2026</p>
                  <p className="font-devanagari text-[11px] md:text-xs text-muted-foreground">
                    सहज विवाह व सेमिनार
                  </p>
                </div>
                <div className="rounded-2xl bg-fuchsia-50/90 border border-fuchsia-300/60 px-2.5 py-3 flex flex-col gap-1 justify-center">
                  <p className="font-semibold">15 / 11 / 2026</p>
                  <p className="font-devanagari text-[11px] md:text-xs text-muted-foreground">
                    श्री महालक्ष्मी पूजा
                  </p>
                </div>
              </div>
              <p className="text-xs md:text-sm text-muted-foreground font-devanagari mt-2">
                महाराष्ट्रातील सर्व साधकांसाठी मंगलमय दीपावली संगम, कुटुंबासह उपस्थित राहून चैतन्याचा
                लाभ घ्यावा.
              </p>
            </div>
          </div>

          {/* Venue & Map cards */}
          <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)] gap-8 items-stretch">
            <div className="rounded-3xl border border-border bg-card/85 backdrop-blur-md shadow-lg p-6 md:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Venue</span>
                </div>
                <h3 className="text-xl font-semibold font-devanagari text-foreground">
                  Late P. K. Salve Academy for Music &amp; Fine Arts
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Pipla Dak Bangla, Savner Road,
                  <br />
                  Nagpur – 441 113 (Maharashtra), India
                </p>
              </div>

              <div className="mt-6 space-y-3 text-xs md:text-sm text-muted-foreground font-devanagari">
                <p>
                  सर्व साधकांनी वेळेपूर्वी स्थळी पोहचून निवास, नोंदणी व भोजन व्यवस्थेचा लाभ घ्यावा
                  ही नम्र विनंती.
                </p>
                <p>
                  कृपया स्वतःच्या सोयीसाठी आवश्यक वस्तू, ध्यानासाठी साहित्य आणि गरजेचे दस्तऐवज
                  बरोबर आणावेत.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card/80 shadow-lg overflow-hidden">
              <iframe
                title="Late P. K. Salve Academy for Music & Fine Arts - Map"
                src="https://www.google.com/maps?q=Late%20P.%20K.%20Salve%20Academy%20for%20Music%20%26%20Fine%20Arts%20Nagpur&output=embed"
                className="w-full h-[260px] md:h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default DiwaliPujaPage;

