import Layout from "@/components/Layout";
import { BookOpen, Download, Eye, Sparkles } from "lucide-react";

// Add more sessions here as their PDFs are placed in public/Narishakti/
const sessions = [
  {
    id: "satra-1",
    number: "१",
    title: "नारीशक्ती सबलीकरण सत्र १",
    subtitle: "Nirmal Women's Empowerment Program – Session 1",
    topics: ["सामूहिक बंधन", "तीन महामंत्र", "नाडी संतुलन", "सामूहिकतेचे महत्व"],
    image: "/Narishakti/chakra-chart.jpg",
    pdf: "/Narishakti/Nirmal_Nari_Shakti_Sabalikaran_Session_1.pdf",
  },
];

type Session = (typeof sessions)[number];

/** Flyer-style banner shown at the top of each session card. */
const SessionFlyer = ({ session }: { session: Session }) => (
  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-rose-100 via-amber-50 to-orange-100">
    {/* soft decorative glows */}
    <div className="absolute -top-16 -left-16 h-48 w-48 rounded-full bg-rose-300/40 blur-3xl" />
    <div className="absolute -bottom-20 right-1/3 h-56 w-56 rounded-full bg-amber-300/40 blur-3xl" />
    <div className="absolute inset-3 rounded-2xl border border-white/70 pointer-events-none" />

    <div className="relative z-10 h-full grid grid-cols-[1.15fr_1fr] gap-3 p-5 sm:p-6">
      {/* Text side */}
      <div className="flex flex-col justify-between min-w-0">
        <div>
          <span className="inline-block rounded-full bg-white/80 px-2.5 py-1 text-[10px] sm:text-xs font-semibold text-rose-700 font-devanagari shadow-sm">
            महाराष्ट्र राज्य सहजयोग प्रस्तुत
          </span>
          <h3 className="mt-2 sm:mt-3 font-devanagari font-extrabold leading-tight">
            <span className="block text-lg sm:text-2xl md:text-[26px] text-rose-700">
              निर्मल नारी शक्ती
            </span>
            <span className="block text-xl sm:text-3xl md:text-[32px] text-orange-600">
              सबलीकरण
            </span>
          </h3>
          <p className="mt-1 text-[10px] sm:text-xs font-medium text-rose-900/70 italic">
            Nirmal Women's Empowerment Program
          </p>
        </div>

        <ul className="hidden sm:block space-y-1 text-xs text-rose-950/80 font-devanagari">
          {session.topics.map((t) => (
            <li key={t} className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
              {t}
            </li>
          ))}
        </ul>

        <div className="inline-flex items-center gap-2 self-start rounded-full gradient-primary px-3 py-1.5 sm:px-4 sm:py-2 text-primary-foreground shadow-md">
          <span className="font-devanagari font-bold text-sm sm:text-lg leading-none">
            सत्र {session.number}
          </span>
          <span className="text-[10px] sm:text-xs opacity-90">Session {sessions.indexOf(session) + 1}</span>
        </div>
      </div>

      {/* Image side */}
      <div className="relative flex items-center justify-center">
        <img
          src={session.image}
          alt="सहजयोग चक्र तक्ता"
          className="h-[88%] w-auto max-w-full rotate-2 rounded-lg border-4 border-white object-contain shadow-xl bg-white"
          loading="lazy"
        />
        <img
          src="/images/maa.png"
          alt="श्री माताजी निर्मला देवी"
          className="absolute -top-1 -right-1 h-14 w-14 sm:h-20 sm:w-20 object-contain drop-shadow-md"
          loading="lazy"
        />
      </div>
    </div>
  </div>
);

const NirmalNarishaktiPage = () => {
  return (
    <Layout>
      <section className="py-12 md:py-16 bg-gradient-to-b from-section-alt via-background to-background min-h-[70vh]">
        <div className="max-w-5xl mx-auto px-4 lg:px-6">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card/95 backdrop-blur-md shadow-xl px-6 py-7 md:px-10 md:py-9 mb-10 md:mb-12">
            <div className="absolute -top-24 -right-10 w-52 h-52 bg-gradient-to-br from-primary/40 via-amber-300/50 to-orange-400/40 blur-3xl opacity-80 pointer-events-none" />
            <div className="absolute -bottom-16 -left-10 w-44 h-44 bg-gradient-to-tr from-primary/25 via-amber-200/40 to-orange-300/30 blur-3xl opacity-80 pointer-events-none" />

            <div className="relative z-10 space-y-3 md:space-y-4 max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                <span className="font-devanagari">महाराष्ट्र राज्य सहजयोग</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold font-devanagari text-foreground tracking-tight">
                निर्मल नारीशक्ती
              </h1>
              <p className="text-sm md:text-base text-muted-foreground font-devanagari">
                नारीशक्ती सबलीकरण सत्रांचे साहित्य येथे उपलब्ध आहे.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {sessions.map((item) => (
              <article
                key={item.id}
                className="w-full max-w-xl overflow-hidden rounded-2xl bg-card border border-border/80 shadow-lg card-hover"
              >
                <SessionFlyer session={item} />

                <div className="px-6 py-6 space-y-3">
                  <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary font-devanagari">
                    निर्मल नारीशक्ती
                  </span>
                  <h2 className="text-xl md:text-2xl font-bold text-foreground font-devanagari">
                    {item.title}
                  </h2>
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen className="h-4 w-4 text-primary shrink-0" />
                    {item.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={item.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 gradient-primary text-primary-foreground px-5 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-[1.02] transition-all duration-200 glow-shadow text-sm font-devanagari"
                    >
                      <Eye className="h-4 w-4" />
                      PDF पहा
                    </a>
                    <a
                      href={item.pdf}
                      download
                      className="inline-flex items-center justify-center gap-2 border border-primary/40 text-primary px-5 py-3 rounded-xl font-semibold hover:bg-primary/5 transition-all duration-200 text-sm font-devanagari"
                    >
                      <Download className="h-4 w-4" />
                      डाउनलोड
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NirmalNarishaktiPage;
