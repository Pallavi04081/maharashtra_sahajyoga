import Layout from "@/components/Layout";
import { Calendar, MapPin, Play } from "lucide-react";

type DarshanVideo = {
  id: string;
  region: string;
  dateTime: string;
  organizer: string;
  eventName: string;
  partLabel: string;
  imageSrc: string;
  imageAlt: string;
  videoUrl?: string;
};

const darshanVideos: DarshanVideo[] = [
  {
    id: "1",
    region: "विदर्भ",
    dateTime: "19 जानेवारी सुबह 10:30 बजे",
    organizer: "PRATISHTHAN, PUNE",
    eventName: "दिवाली महोत्सव 2020",
    partLabel: "महाराष्ट्र सहज दर्शन भाग 1",
    imageSrc: "/images/vidarbha.jpeg",
    imageAlt: "विदर्भ महाराष्ट्र सहज दर्शन",
    videoUrl: "https://youtu.be/Oz4BWCPi_NY",
  },
  {
    id: "2",
    region: "नासिक, अहमदनगर, धुले",
    dateTime: "20 नवंबर सुबह 10:30 बजे",
    organizer: "PRATISHTHAN, PUNE",
    eventName: "दिवाली महोत्सव 2020",
    partLabel: "महाराष्ट्र सहज दर्शन भाग 2",
    imageSrc: "/images/nashik.jpeg",
    imageAlt: "नासिक, अहमदनगर, धुले महाराष्ट्र सहज दर्शन",
    videoUrl: "https://youtu.be/eQ3CZ6TYG1k",
  },
  {
    id: "3",
    region: "कोकण, मुंबई",
    dateTime: "21 नवंबर सुबह 10:30 बजे",
    organizer: "PRATISHTHAN, PUNE",
    eventName: "दिवाली महोत्सव 2020",
    partLabel: "महाराष्ट्र सहज दर्शन भाग 3",
    imageSrc: "/images/Bramhpuri.jpeg",
    imageAlt: "कोकण, मुंबई महाराष्ट्र सहज दर्शन",
    videoUrl: "https://youtu.be/I1Yj0_ltDn4",
  },
  {
    id: "4",
    region: "पुणे, सातारा, सांगली",
    dateTime: "22 नवंबर सुबह 10:30 बजे",
    organizer: "PRATISHTHAN, PUNE",
    eventName: "दिवाली महोत्सव 2020",
    partLabel: "महाराष्ट्र सहज दर्शन भाग 4",
    imageSrc: "/images/jalgaon.jpeg",
    imageAlt: "पुणे, सातारा, सांगली महाराष्ट्र सहज दर्शन",
    videoUrl: "https://youtu.be/Xp_mTWOe09U",
  },
];

const VideoCard = ({ item }: { item: DarshanVideo }) => (
  <article className="group h-full">
    <a
      href={item.videoUrl || "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="block h-full rounded-3xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-2xl hover:border-primary/40 transition-all duration-300 card-hover"
    >
      <div className="flex flex-col h-full">
        <div className="relative w-full bg-muted overflow-hidden">
          <div className="aspect-[16/9] w-full flex items-center justify-center bg-muted">
            <img
              src={item.imageSrc}
              alt={item.imageAlt}
              className="block max-h-[260px] w-full object-contain"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-foreground/10 to-transparent pointer-events-none" />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-[11px] sm:text-xs text-card">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm font-devanagari">
              <MapPin className="h-3 w-3" />
              {item.region}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-sm">
              <Calendar className="h-3 w-3" />
              {item.dateTime}
            </span>
          </div>
          <span className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white/95 text-primary shadow-xl ring-4 ring-white/80 group-hover:scale-110 transition-transform">
              <Play className="h-6 w-6 sm:h-7 sm:w-7 ml-0.5" fill="currentColor" />
            </span>
          </span>
        </div>

        <div className="flex-1 px-4 pt-4 pb-5 space-y-2 text-center">
          <p className="text-xs text-muted-foreground font-devanagari">
            {item.eventName} · {item.organizer}
          </p>
          <h3 className="text-base md:text-lg font-devanagari font-semibold text-foreground">
            {item.partLabel}
          </h3>
          <p className="mt-1 text-[11px] text-muted-foreground font-devanagari">
            {item.region} · {item.dateTime}
          </p>
        </div>
      </div>
    </a>
  </article>
);

const MaharashtraSahajDarshanPage = () => {
  return (
    <Layout>
      <section className="py-10 md:py-16 bg-gradient-to-b from-section-alt via-background to-background min-h-screen">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 space-y-10 md:space-y-12">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card/90 backdrop-blur-md shadow-xl px-6 py-7 md:px-10 md:py-9">
            <div className="absolute -top-24 -right-10 w-64 h-64 bg-gradient-to-br from-primary/40 via-amber-300/60 to-orange-400/40 blur-3xl opacity-80 pointer-events-none" />
            <div className="absolute -bottom-20 -left-10 w-56 h-56 bg-gradient-to-tr from-primary/25 via-amber-200/40 to-orange-300/30 blur-3xl opacity-80 pointer-events-none" />

            <div className="relative z-10 max-w-3xl space-y-3 md:space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
                <span className="font-devanagari">दिवाळी महोत्सव · प्रतिष्ठान, पुणे</span>
              </div>
              <h1 className="text-2xl md:text-3xl lg:text-[32px] font-bold tracking-tight font-devanagari text-foreground">
                महाराष्ट्र सहज दर्शन
              </h1>
              <p className="text-sm md:text-base text-muted-foreground font-devanagari max-w-2xl">
                प्रतिष्ठान, पुणे द्वारे आयोजित दिवाली महोत्सव कार्यक्रमांचे व्हिडिओ दर्शन. प्रत्येक भागामध्ये
                महाराष्ट्रातील वेगवेगळ्या विभागातील सहजयोग केंद्रांचे सुंदर दर्शन.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <div className="section-divider mb-3" />
                <h2 className="text-lg md:text-xl font-semibold font-devanagari text-foreground">
                  व्हिडिओ भाग
                </h2>
                <p className="text-xs md:text-sm text-muted-foreground font-devanagari">
                  महाराष्ट्रातील विविध भागांचे दिवाळी महोत्सव कार्यक्रम
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:gap-8 sm:grid-cols-2">
              {darshanVideos.map((item) => (
                <VideoCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default MaharashtraSahajDarshanPage;
