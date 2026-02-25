import Layout from "@/components/Layout";
import { Play } from "lucide-react";

type DarshanVideo = {
  id: string;
  region: string;
  dateTime: string;
  organizer: string;
  eventName: string;
  partLabel: string;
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
  },
  {
    id: "2",
    region: "नासिक, अहमदनगर, धुले",
    dateTime: "20 नवंबर सुबह 10:30 बजे",
    organizer: "PRATISHTHAN, PUNE",
    eventName: "दिवाली महोत्सव 2020",
    partLabel: "महाराष्ट्र सहज दर्शन भाग 2",
  },
  {
    id: "3",
    region: "कोकण, मुंबई",
    dateTime: "21 नवंबर सुबह 10:30 बजे",
    organizer: "PRATISHTHAN, PUNE",
    eventName: "दिवाली महोत्सव 2020",
    partLabel: "महाराष्ट्र सहज दर्शन भाग 3",
  },
  {
    id: "4",
    region: "पुणे, सातारा, सांगली",
    dateTime: "22 नवंबर सुबह 10:30 बजे",
    organizer: "PRATISHTHAN, PUNE",
    eventName: "दिवाली महोत्सव 2020",
    partLabel: "महाराष्ट्र सहज दर्शन भाग 4",
  },
];

const VideoCard = ({ item }: { item: DarshanVideo }) => (
  <article className="group">
    <a
      href={item.videoUrl || "#"}
      className="block rounded-2xl overflow-hidden bg-gradient-to-br from-amber-400/90 via-orange-400 to-orange-500 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
    >
      <div className="flex flex-col sm:flex-row min-h-[200px]">
        {/* Left: Map area – add your Maharashtra map image inside map-image slot */}
        <div className="relative flex-1 min-h-[140px] sm:min-h-0 flex items-center justify-center bg-white/20 p-4">
          <div className="relative flex items-center justify-center w-full h-full max-w-[180px] mx-auto aspect-[3/4] rounded-lg overflow-hidden bg-muted/50 border border-white/30">
            <div className="absolute inset-0 z-0">
              {/* Add map image: <img src="/images/maharashtra-map.png" alt="" className="w-full h-full object-contain" /> */}
            </div>
            <p className="relative z-10 text-[10px] sm:text-xs font-devanagari font-semibold text-white text-center drop-shadow-md px-2">
              महाराष्ट्र सहज दर्शन
            </p>
            <span className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
              <span className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-white/95 text-orange-500 shadow-lg group-hover:bg-white group-hover:scale-110 transition-transform pointer-events-auto">
                <Play className="h-6 w-6 sm:h-7 sm:w-7 ml-0.5" fill="currentColor" />
              </span>
            </span>
          </div>
        </div>

        {/* Right: Add your event / Shree Mataji image inside card-image slot */}
        <div className="flex-1 flex flex-col sm:min-w-[180px]">
          <div className="relative aspect-[4/3] sm:aspect-square sm:min-h-[200px] bg-muted overflow-hidden border-b border-white/20">
            {/* Add image: <img src="/images/your-image.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" /> */}
          </div>
          <div className="p-3 sm:p-4 bg-white/95 backdrop-blur-sm">
            <p className="text-xs font-devanagari font-semibold text-foreground">{item.region}</p>
            <p className="text-[11px] font-devanagari text-muted-foreground mt-0.5">
              {item.dateTime}
            </p>
            <div className="flex items-center gap-1.5 mt-2 text-[10px] text-muted-foreground">
              <Play className="h-3 w-3 shrink-0" fill="currentColor" />
              <span>{item.organizer}</span>
            </div>
            <p className="text-xs font-devanagari font-medium text-foreground mt-1">
              {item.eventName}
            </p>
          </div>
        </div>
      </div>
    </a>
    <p className="mt-2 text-sm font-devanagari text-muted-foreground text-center">
      {item.partLabel}
    </p>
  </article>
);

const MaharashtraSahajDarshanPage = () => {
  return (
    <Layout>
      <section className="py-10 md:py-14 bg-background min-h-screen">
        <div className="max-w-6xl mx-auto px-4 lg:px-6">
          {/* Page title */}
          <div className="mb-8 md:mb-10">
            <h1 className="text-2xl md:text-3xl font-bold font-devanagari text-foreground">
              महाराष्ट्र सहज दर्शन
            </h1>
            <p className="mt-2 text-sm md:text-base text-muted-foreground font-devanagari max-w-2xl">
              प्रतिष्ठान, पुणे द्वारे आयोजित दिवाली महोत्सव कार्यक्रमांचे व्हिडिओ दर्शन. प्रत्येक भागात
              विविध प्रदेशांचे कार्यक्रम.
            </p>
          </div>

          {/* Video cards grid – same layout as screenshot */}
          <div className="grid gap-8 sm:grid-cols-2">
            {darshanVideos.map((item) => (
              <VideoCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default MaharashtraSahajDarshanPage;
