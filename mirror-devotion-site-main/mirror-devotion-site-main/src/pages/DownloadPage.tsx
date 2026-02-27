import Layout from "@/components/Layout";
import { Download, FileMusic, Film, Image, Megaphone, Sparkles } from "lucide-react";

const downloadCategories = [
  {
    id: "video",
    title: "व्हिडीओ",
    subtitle: "सहजयोग प्रवचन आणि कार्यक्रम",
    icon: Film,
    href: "https://drive.google.com/drive/folders/1aqM1Mj_EUl8tGRt1VItDJaaHNM99DjIW",
  },
  {
    id: "banners",
    title: "बॅनर आणि पोस्टर्स",
    subtitle: "प्रचारासाठी तयार डिझाईन्स",
    icon: Image,
    href: "https://drive.google.com/drive/folders/1fVlaWSI9ypPundxOxrUbA40zmKN9UOd2",
  },
  {
    id: "instrumentals",
    title: "Instrumentals",
    subtitle: "भजन, आरतीसाठी साउंड ट्रॅक्स",
    icon: FileMusic,
    href: "https://drive.google.com/drive/folders/1oKErFPhYh7dKzdUiJkn1FU8IKAs51D_c?usp=sharing",
  },
  {
    id: "cdr",
    title: "CDR Files",
    subtitle: "प्रिंट-रेडी CorelDraw फाईल्स",
    icon: Sparkles,
    href: "https://drive.google.com/drive/folders/12TyIbeC2CxkNTMSADZzFmGeMZ01s0Zp5?usp=sharing",
  },
  {
    id: "prachar-video",
    title: "प्रचार व्हिडीओ",
    subtitle: "लोकांपर्यंत सहजयोग पोहोचवण्यासाठी",
    icon: Megaphone,
    href: "https://drive.google.com/drive/folders/1BKWWEd0AB6pAwvqixFeN-0HSiU6IMiQt?usp=sharing",
  },
  {
    id: "promo",
    title: "प्रोमो",
    subtitle: "कार्यक्रमांसाठी लहान व्हिडीओ क्लिप्स",
    icon: Film,
    href: "https://drive.google.com/drive/folders/1B8DDd01UBteZGhYo98vMV9NngnRaLm__?usp=sharing",
  },
  {
    id: "mataji-photos",
    title: "श्री माताजींचे फोटो",
    subtitle: "उच्च दर्जाचे फोटोज",
    icon: Image,
    href: "https://drive.google.com/drive/folders/1INnsQJeJtjO2OS5M_bWsqQEYaoqRusgk?usp=sharing",
  },
];

const DownloadPage = () => {
  return (
    <Layout>
      <section className="py-12 md:py-16 bg-gradient-to-b from-section-alt via-background to-background min-h-[70vh]">
        <div className="max-w-5xl mx-auto px-4 lg:px-6">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card/95 backdrop-blur-md shadow-xl px-6 py-7 md:px-10 md:py-9 mb-10 md:mb-12">
            <div className="absolute -top-24 -right-10 w-52 h-52 bg-gradient-to-br from-primary/40 via-amber-300/50 to-orange-400/40 blur-3xl opacity-80 pointer-events-none" />
            <div className="absolute -bottom-16 -left-10 w-44 h-44 bg-gradient-to-tr from-primary/25 via-amber-200/40 to-orange-300/30 blur-3xl opacity-80 pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-3 md:space-y-4 max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
                  <span className="font-devanagari">सहजयोग प्रचार साहित्य</span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold font-devanagari text-foreground tracking-tight">
                  Download Center
                </h1>
                <p className="text-sm md:text-base text-muted-foreground font-devanagari">
                  महाराष्ट्र सहजयोगचे अधिकृत बॅनर, व्हिडीओ, फोटो आणि इतर डिजिटल साहित्य येथे
                  उपलब्ध आहे. केंद्र, कार्यक्रम किंवा प्रचार कार्यासाठी थेट वापरता येईल.
                </p>
              </div>
              <div className="hidden md:flex items-center justify-center">
                <div className="relative">
                  <div className="absolute -inset-3 gradient-primary opacity-30 blur-xl" />
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-background border border-primary/30 shadow-lg">
                    <Download className="h-9 w-9 text-primary" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div>
                <div className="section-divider mb-3" />
                <h2 className="text-lg md:text-xl font-semibold font-devanagari text-foreground">
                  उपलब्ध प्रकार
                </h2>
                <p className="text-xs md:text-sm text-muted-foreground font-devanagari">
                  सहजयोग प्रचार आणि केंद्र व्यवस्थेसाठी आवश्यक सर्व साहित्य एकाच ठिकाणी
                </p>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {downloadCategories.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="relative rounded-2xl bg-card border border-border/80 shadow-sm px-5 py-6 flex flex-col justify-between overflow-hidden card-hover"
                  >
                    <div className="absolute -top-8 -right-6 h-20 w-20 rounded-full gradient-primary opacity-10" />
                    <div className="relative flex flex-col items-start gap-3">
                      <div className="inline-flex items-center justify-center rounded-2xl bg-primary/10 text-primary p-2.5 shadow-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h2 className="text-base md:text-lg font-semibold text-foreground font-devanagari">
                        {item.title}
                      </h2>
                      {item.subtitle && (
                        <p className="text-xs md:text-sm text-muted-foreground font-devanagari">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                    <div className="relative mt-5">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 gradient-primary text-primary-foreground px-4 py-2.5 rounded-xl font-semibold hover:shadow-lg hover:scale-[1.02] transition-all duration-200 glow-shadow text-xs md:text-sm"
                      >
                        <Download className="h-4 w-4" />
                        डाउनलोड करा
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default DownloadPage;
