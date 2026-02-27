import Layout from "@/components/Layout";
import { Users, Phone, MapPin } from "lucide-react";

interface Member {
  name: string;
  phone?: string;
  location?: string;
  role?: string;
  highlight?: boolean;
}

interface Section {
  title: string;
  subtitle?: string;
  columns?: 2 | 3 | 4;
  members: Member[];
}

const coreSections: Section[] = [
  {
    title: "महाराष्ट्र राज्य सहजयोग समिती 2022–25",
    subtitle: "राज्य स्तरावरील कार्यकारिणी",
    columns: 2,
    members: [
      {
        role: "राज्य समन्वयक",
        name: "श्री महेश धांडेकर",
        phone: "9372822437",
        location: "नागपूर",
        highlight: true,
      },
      {
        role:
          "सह राज्य समन्वयक (पश्चिम महाराष्ट्र व कोकण) आणि सहज विवाह व संस्थात्मक, शिक्षण क्षेत्र प्रचार समिती समन्वयक",
        name: "विलास वसंतराव दलाल",
        phone: "9766500782",
        location: "अमरावती",
      },
      {
        role: "सहज विवाह",
        name: "श्री प्रशांत कोळपकर",
        phone: "9922443192",
        location: "नाशिक",
      },
      {
        role: "खजिनदार",
        name: "श्री विनोद चौरिसया",
        phone: "9403213965",
        location: "नागपूर",
      },
      {
        role: "सह खजिनदार",
        name: "श्री नंदकिशोर गणोरकर",
        phone: "9822221885",
        location: "नागपूर",
      },
      {
        role: "युवाशक्ती समन्वयक",
        name: "डॉ. मेजर वैभव चंदनखेडे",
        phone: "7350762001",
        location: "नागपूर",
      },
      {
        role: "सांस्कृतिक विभाग समन्वयक",
        name: "श्री चंद्रशेखर कुडमेथे",
        phone: "9860470639",
        location: "यवतमाळ",
      },
    ],
  },
];

const functionalSections: Section[] = [
  {
    title: "सहज कृषी प्रचार प्रसार समन्वयक",
    subtitle: "उत्तर महाराष्ट्र, पश्चिम महाराष्ट्र व कोकण · मराठवाडा व विदर्भ",
    columns: 2,
    members: [
      {
        role: "उत्तर महाराष्ट्र, पश्चिम महाराष्ट्र व कोकण",
        name: "श्री नामदेव रहाणे",
        phone: "9552273001",
        location: "अहिल्या नगर",
      },
      {
        role: "मराठवाडा व विदर्भ",
        name: "श्री पंजाबराव बिहाड",
        phone: "9552273001",
        location: "अकोला",
      },
    ],
  },
];

const regionalSections: Section[] = [
  {
    title: "विभागीय समन्वयक (विदर्भ)",
    columns: 3,
    members: [
      {
        name: "श्री विलास वसंतराव दलाल",
        phone: "9420188737",
        location: "वर्धा, अमरावती",
      },
      {
        name: "डॉ. गजानन प्रतापराव देशमुख",
        phone: "8459512428",
        location: "अकोला, बुलढाणा, यवतमाळ, वाशीम",
      },
      {
        name: "श्री गजानन तुकाराम कासावार",
        phone: "9372822437",
        location: "वणी (यवतमाळ)",
      },
      {
        role: "महाराष्ट्र राज्य समन्वयक",
        name: "श्री महेश धांडेकर",
        phone: "9372822437",
        location: "भंडारा, गोंदिया, नागपूर",
      },
      {
        name: "श्री संतोष अकुलवार",
        phone: "9403314169",
        location: "चंद्रपूर",
      },
      {
        name: "श्री यशवंत भेंडारे",
        phone: "8378082854",
        location: "गडचिरोली",
      },
    ],
  },
  {
    title: "विभागीय समन्वयक (उत्तर महाराष्ट्र व मराठवाडा विभाग)",
    columns: 3,
    members: [
      {
        name: "श्री देवीदास बागुल",
        phone: "9421508235",
        location: "नाशिक",
      },
      {
        name: "श्री अविनाश सोपान सावळे",
        phone: "9763630264",
        location: "जळगाव",
      },
      {
        name: "श्री तुषार बनकटराव साळवे",
        phone: "8275586537",
        location: "नंदुरबार, धुळे",
      },
      {
        name: "श्री दीपक यशवंत कळसे",
        phone: "9823709612",
        location: "अहिल्या नगर (अहमदनगर)",
      },
      {
        name: "डॉ. ज्योती सूर्यवंशी",
        phone: "9960202152",
        location: "बीड",
      },
      {
        name: "श्री प्रकाश पांडुरंग शिंदे",
        phone: "9422963585",
        location: "जालना, परभणी, छ. संभाजीनगर",
      },
      {
        name: "श्री गोविंद सुधाकरराव बोकण",
        phone: "8484000721",
        location: "हिंगोली, नांदेड",
      },
      {
        name: "मनिषा माधवराव झिले",
        phone: "8788658323",
        location: "उस्मानाबाद, लातूर",
      },
    ],
  },
  {
    title: "विभागीय समन्वयक (पश्चिम महाराष्ट्र व कोकण विभाग)",
    columns: 3,
    members: [
      {
        name: "रविकिरण श्रीरंग शिंदे",
        phone: "9423263698",
        location: "पुणे, सातारा, सोलापूर",
      },
      {
        name: "श्री रवींद्र बलगुंदे",
        phone: "9421219836",
        location: "कोल्हापूर, सांगली, सिंधुदुर्ग",
      },
      {
        name: "श्री धर्मा रामा जोशी",
        phone: "9322082065",
        location: "रायगड, रत्नागिरी",
      },
    ],
  },
  {
    title: "महिला शक्ती विकास समिती",
    columns: 2,
    members: [
      {
        name: "सौ. आरती तडस",
        phone: "9960485720",
        location: "नागपूर, विदर्भ",
      },
      {
        name: "सौ. जयश्री भामरे",
        phone: "9423970993",
        location: "नाशिक, उत्तर महाराष्ट्र",
      },
      {
        name: "सौ. वर्षा खिस्ते",
        phone: "8275941329",
        location: "मराठवाडा",
      },
      {
        name: "सौ. सोनाली पातोळे",
        phone: "8080482449",
        location: "पश्चिम महाराष्ट्र व कोकण, पुणे",
      },
    ],
  },
];

const MemberCard = ({ member }: { member: Member }) => (
  <div
    className={`rounded-2xl border shadow-sm p-4 md:p-5 flex flex-col gap-1.5 items-center text-center card-hover ${member.highlight
      ? "bg-gradient-to-br from-primary/10 via-card to-background border-primary/60"
      : "bg-card border-border"
      }`}
  >
    {member.role && (
      <p className="font-devanagari mb-1 text-sm md:text-base font-semibold text-primary">
        {member.role}
      </p>
    )}
    <p className="font-devanagari font-semibold text-foreground text-sm md:text-base">
      {member.name}
    </p>
    {member.phone && (
      <p className="flex items-center justify-center gap-1 text-xs md:text-sm text-muted-foreground">
        <Phone className="h-3.5 w-3.5" />
        <span>{member.phone}</span>
      </p>
    )}
    {member.location && (
      <p className="flex items-center justify-center gap-1.5 text-sm md:text-base font-medium text-primary font-devanagari">
        <MapPin className="h-4 w-4 shrink-0" />
        <span>{member.location}</span>
      </p>
    )}
  </div>
);

const SectionBlock = ({ section }: { section: Section }) => {
  const cols =
    section.columns === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : section.columns === 3
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        : "grid-cols-1 sm:grid-cols-2";

  return (
    <section className="space-y-6">
      <div className="text-center space-y-3">
        <h2 className="text-xl md:text-2xl font-bold font-devanagari text-foreground">
          <span className="inline-block px-4 md:px-6 py-1.5 md:py-2 rounded-full bg-gradient-to-r from-primary/10 via-background to-primary/5 border border-primary/40 shadow-sm">
            {section.title}
          </span>
        </h2>
        {section.subtitle && (
          <p className="text-xs md:text-sm text-muted-foreground font-devanagari">
            {section.subtitle}
          </p>
        )}
        <div className="section-divider mx-auto mt-1.5" />
      </div>
      <div className={`grid gap-4 md:gap-5 ${cols}`}>
        {section.members.map((m, idx) => (
          <MemberCard key={`${section.title}-${idx}`} member={m} />
        ))}
      </div>
    </section>
  );
};

const StateSamitiPage = () => {
  return (
    <Layout>
      <section className="py-16 md:py-20 bg-gradient-to-b from-orange-50/60 via-background to-background">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 space-y-12 md:space-y-14">
          {/* Hero */}
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card/90 backdrop-blur-md shadow-xl p-6 md:p-8">
            <div className="absolute -top-24 -right-10 w-64 h-64 bg-gradient-to-br from-primary/30 via-amber-300/60 to-pink-400/50 blur-3xl opacity-80 pointer-events-none" />
            <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-3 md:space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  <Users className="h-3.5 w-3.5" />
                  <span className="font-devanagari">
                    महाराष्ट्र राज्य सहजयोग समिती
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl lg:text-[32px] font-bold tracking-tight font-devanagari text-foreground">
                  राज्य समिती (2022 – 25)
                </h1>
                <p className="text-sm md:text-base text-muted-foreground font-devanagari">
                  महाराष्ट्र राज्यातील सहजयोगाच्या सर्वांगीण कार्याचे नियोजन, समन्वय,
                  प्रसारकार्य, युवक, सांस्कृतिक व कृषी विभाग तसेच विभागीय समन्वयकांचे
                  मार्गदर्शन करणारी कार्यकारिणी.
                </p>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-amber-50 via-primary/5 to-background border border-primary/20 p-2 md:p-3 max-w-xs overflow-hidden shadow-md">
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src="/images/shree%20mataji%20image.jpeg"
                    alt="H.H. Shri Mataji Nirmala Devi"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Core committee */}
          {coreSections.map((section) => (
            <SectionBlock key={section.title} section={section} />
          ))}

          {/* Functional responsibilities */}
          {functionalSections.map((section) => (
            <SectionBlock key={section.title} section={section} />
          ))}

          {/* Regional sections */}
          {regionalSections.map((section) => (
            <SectionBlock key={section.title} section={section} />
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default StateSamitiPage;

