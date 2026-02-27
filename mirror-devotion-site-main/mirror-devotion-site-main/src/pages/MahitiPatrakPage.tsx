import Layout from "@/components/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FileText, Megaphone, Users } from "lucide-react";

const MahitiPatrakPage = () => {
  return (
    <Layout>
      <section className="py-10 md:py-16 bg-gradient-to-b from-section-alt via-background to-background min-h-screen">
        <div className="max-w-5xl mx-auto px-4 lg:px-6 space-y-10 md:space-y-12">
          {/* Hero / title */}
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card/90 backdrop-blur-md shadow-xl px-6 py-7 md:px-10 md:py-9">
            <div className="absolute -top-24 -right-10 w-64 h-64 bg-gradient-to-br from-primary/40 via-amber-300/60 to-orange-400/40 blur-3xl opacity-80 pointer-events-none" />
            <div className="absolute -bottom-20 -left-10 w-56 h-56 bg-gradient-to-tr from-primary/25 via-amber-200/40 to-orange-300/30 blur-3xl opacity-80 pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-3 md:space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
                  <FileText className="h-3.5 w-3.5" />
                  <span className="font-devanagari">महाराष्ट्र राज्य सहजयोग समिती</span>
                </div>
                <h1 className="text-2xl md:text-3xl lg:text-[32px] font-bold tracking-tight font-devanagari text-foreground">
                  माहिती पत्रक
                </h1>
                <p className="text-sm md:text-base text-muted-foreground font-devanagari">
                  महाराष्ट्र राज्य सहजयोग समिती 2022–25 तर्फे युवाशक्ती समितीची घोषणा, चैतन्य रथ
                  प्रचार कार्याचा अहवाल आणि श्री माताजींच्या जन्मशताब्दी वर्षातील विशेष संदेश.
                </p>
              </div>
            </div>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {/* Yuvashakti announcement */}
            <AccordionItem
              value="yuvashakti"
              className="border border-primary/20 rounded-xl bg-card"
            >
              <AccordionTrigger className="px-4 md:px-5 py-3 md:py-3.5 font-devanagari text-sm md:text-base text-foreground hover:no-underline">
                महाराष्ट्र राज्य युवाशक्ती समिती 2022–25 निवड संबंधी घोषणा (दि. ५ मे २०२२)
              </AccordionTrigger>
              <AccordionContent className="border-t border-primary/10 px-4 md:px-5 py-4 md:py-5">
                <article className="space-y-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="inline-flex items-center justify-center rounded-xl bg-primary/10 text-primary p-2.5">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-lg md:text-xl font-semibold font-devanagari text-foreground">
                        महाराष्ट्र राज्य युवाशक्ती समिती 2022–25
                      </h2>
                      <p className="text-xs md:text-sm text-muted-foreground font-devanagari">
                        निवड संबंधी घोषणा – दि. ५ मे २०२२
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-muted-foreground font-devanagari leading-relaxed">
                    <p>जय श्री माताजी</p>
                    <p>Maharashtra Sahajayoga State Yuvashakti Committee List for Year 2022–25</p>
                    <p>1. State Yuvashakti Coordinator – धनंजय खलतकर, नागपूर (8308060006)</p>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-2 text-xs md:text-sm text-muted-foreground font-devanagari leading-relaxed">
                    <div className="space-y-1.5">
                      <p className="font-semibold text-foreground">Vidarbh Region</p>
                      <p>
                        Nagpur, Bhandara, Gondiya – Kunal Paidalwar 7276627298 आणि Najuka Bhandarkar
                        8793080015
                      </p>
                      <p>
                        Amravati, Yavatmal, Wardha – Vaibhav Ghuse 7020137152 आणि Neha Mirani 9823542383
                      </p>
                      <p>Akola, Buldhana, Washim, Hingoli – Pawan Ingale 9623500729</p>
                      <p>Chandrapur, Gadchiroli – Nitin Watguhe 9764647156</p>
                    </div>
                    <div className="space-y-1.5">
                      <p className="font-semibold text-foreground">North Maharashtra &amp; Marathwada Region</p>
                      <p>Jalgaon, Nandurbar, Dhule – Mahesh Jamodkar 9561331314</p>
                      <p>Nashik – Dheeraj Bhargave 9923159773</p>
                      <p>Ahmednagar – To be announced</p>
                      <p>Aurangabad – To be announced</p>
                      <p>Beed, Parbhani, Jalana – Dr. Jyoti Suryvanshi 9960202152</p>
                      <p>Nanded, Latur – Kamal Rathod 7507299152</p>
                    </div>
                  </div>

                  <div className="mt-4 text-xs md:text-sm text-muted-foreground font-devanagari leading-relaxed">
                    <p className="font-semibold text-foreground mb-1">Western Maharashtra and Kokan Region</p>
                    <p>Pune, Satara, Osmanabad, Solapur – Paresh Patil 9623239694</p>
                    <p>Raigad, Ratnagiri – Alok Sarang 9082461192</p>
                    <p>Kolhapur, Sindhudurg – Pravin Chopde 9834695812</p>
                    <p>Sangli – Shreyas Mane 9373155771</p>
                  </div>

                  <div className="mt-4 text-xs md:text-sm text-muted-foreground font-devanagari leading-relaxed space-y-1.5">
                    <p>
                      सर्व सदस्यांचे महाराष्ट्र सामूहिकते तर्फे अभिनंदन. श्री माताजीं ना अपेक्षित असलेला
                      महाराष्ट्रातील युवाशक्तीचा विकास ह्या समिती द्वारे होवो ह्या शुभेच्छा.
                    </p>
                    <p>Jai Shri Mataji</p>
                    <p>महाराष्ट्र राज्य सहजयोग समिती 2022–25</p>
                  </div>
                </article>
              </AccordionContent>
            </AccordionItem>

            {/* Chaitanya Rath report – Message 2 */}
            <AccordionItem
              value="message2"
              className="border border-primary/20 rounded-xl bg-card"
            >
              <AccordionTrigger className="px-4 md:px-5 py-3 md:py-3.5 font-devanagari text-sm md:text-base text-foreground hover:no-underline">
                श्री माताजी जन्मशताब्दी वर्ष 2022–23 – प्रचार संदेश क्रमांक २ (दि. ५ मे २०२२)
              </AccordionTrigger>
              <AccordionContent className="border-t border-primary/10 px-4 md:px-5 py-4 md:py-5">
                <article className="space-y-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="inline-flex items-center justify-center rounded-xl bg-primary/10 text-primary p-2.5">
                      <Megaphone className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-lg md:text-xl font-semibold font-devanagari text-foreground">
                        जन्मशताब्दी प्रचार – संदेश क्रमांक २
                      </h2>
                      <p className="text-xs md:text-sm text-muted-foreground font-devanagari">
                        श्री माताजी जन्मशताब्दी वर्ष 2022–23 निमित्ताने – दिनांक ५ मे २०२२
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-muted-foreground font-devanagari leading-relaxed">
                    <p>जय श्री माताजी</p>
                    <p>महाराष्ट्रातील सर्व सहजयोगी बंधू भगिनींना सहस्रार दिनाच्या हार्दिक शुभेच्छा.</p>
                    <p>
                      प. पू. श्री माताजींच्या परमकृपेत दि. ०२/०४/२०२२ रोजी गुढीपाडव्याच्या शुभ मुहूर्तावर
                      महाराष्ट्रातील ३ विभागातून (विदर्भ, उत्तर महाराष्ट्र व मराठवाडा, पश्चिम महाराष्ट्र व
                      कोकण) चैतन्य रथा द्वारे प्रचार प्रसाराचे कार्य सुरू झाले व सामुहिकतेत उत्साही वातावरण
                      निर्माण झाले आहे.
                    </p>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-3 text-xs md:text-sm text-muted-foreground font-devanagari leading-relaxed">
                    <div className="space-y-1.5">
                      <p className="font-semibold text-foreground">विदर्भ</p>
                      <p>शालेय कार्यक्रम — ५ · जागृती मिळालेले विद्यार्थी — ३००</p>
                      <p>सार्वजनिक कार्यक्रम — ३४ · जागृती मिळालेले साधक — १६८७</p>
                      <p>एकूण कार्यक्रम — ३९ · नवीन साधक — १९८७</p>
                    </div>
                    <div className="space-y-1.5">
                      <p className="font-semibold text-foreground">उत्तर महाराष्ट्र व मराठवाडा</p>
                      <p>शालेय कार्यक्रम — १५ · विद्यार्थी — २०७१</p>
                      <p>सार्वजनिक कार्यक्रम — ७७ · साधक — ४५०४</p>
                      <p>एकूण कार्यक्रम — ९२ · नवीन साधक — ६५७५</p>
                    </div>
                    <div className="space-y-1.5">
                      <p className="font-semibold text-foreground">पश्चिम महाराष्ट्र व कोकण</p>
                      <p>शालेय कार्यक्रम — २४ · विद्यार्थी — २१८५</p>
                      <p>सार्वजनिक कार्यक्रम — ११५ · साधक — ४६५९</p>
                      <p>एकूण कार्यक्रम — १३९ · नवीन साधक — ६८४४</p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 text-xs md:text-sm text-muted-foreground font-devanagari leading-relaxed">
                    <p>
                      या कार्यात योगदान दिलेल्या सर्व सहजींचे हार्दिक अभिनंदन. चैतन्य रथ मे व जून महिन्यात
                      उर्वरित जिल्ह्यांत जाणार आहे.
                    </p>
                    <p>
                      पुढील प्रचार प्रसार कार्यक्रमात आपण सर्व जण अधिक उत्साहाने सहभागी होऊन जास्तीत जास्त
                      साधकांना जागृती देण्यासाठी प्रयत्नांची पराकाष्ठा करू या व श्री माताजींचे स्वप्न साकार
                      करण्याचा प्रयत्न करू या.
                    </p>
                    <p>
                      २१ जून २०२२ आंतरराष्ट्रीय योग दिनाच्या निमित्ताने सर्वत्र जागृती सप्ताहाचे आयोजन करून
                      सहजयोगाचे प्रदर्शन, कार्यालयांमध्ये जागृती अभियान इत्यादी उपक्रम राबविण्याचे आवाहन येथे
                      करण्यात आले आहे.
                    </p>
                    <p>
                      “आता एकच ध्यास — गाव तिथे ध्यानकेंद्र, घर तेथे श्री माताजी.” बोलो आदिशक्ति श्री माताजी श्री
                      निर्मला देवी की जय.
                    </p>
                    <p>जय श्री माताजी · महाराष्ट्र राज्य सहजयोग समिती (2022–25)</p>
                  </div>
                </article>
              </AccordionContent>
            </AccordionItem>

            {/* Message 1 – Chaitanya Rath & online centers */}
            <AccordionItem
              value="message1"
              className="border border-primary/20 rounded-xl bg-card"
            >
              <AccordionTrigger className="px-4 md:px-5 py-3 md:py-3.5 font-devanagari text-sm md:text-base text-foreground hover:no-underline">
                जन्मशताब्दी प्रचार कार्यक्रम – संदेश क्रमांक १ (दि. २ एप्रिल २०२२)
              </AccordionTrigger>
              <AccordionContent className="border-t border-primary/10 px-4 md:px-5 py-4 md:py-5">
                <article className="space-y-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="inline-flex items-center justify-center rounded-xl bg-primary/10 text-primary p-2.5">
                      <Megaphone className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-lg md:text-xl font-semibold font-devanagari text-foreground">
                        जन्मशताब्दी प्रचार कार्यक्रम – संदेश क्रमांक १
                      </h2>
                      <p className="text-xs md:text-sm text-muted-foreground font-devanagari">
                        श्री माताजी निर्मला देवी जन्मशताब्दी वर्ष 2022–23 – दिनांक २ एप्रिल २०२२
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-muted-foreground font-devanagari leading-relaxed">
                    <p>जय श्री माताजी</p>
                    <p>महाराष्ट्रातील सर्व सहजयोगी बंधू भगिनींना गुढीपाडव्याच्या हार्दिक शुभेच्छा.</p>
                    <p>
                      नूतन राज्य समितीने २२ मार्च २०२२ रोजी नागपूर अकॅडमी येथे पूर्व समितीकडून कार्यभार
                      स्वीकारला आहे. श्री माताजींच्या जन्मशताब्दी वर्षानिमित्त संपूर्ण महाराष्ट्रात वर्षभर
                      विविध उपक्रमांद्वारे आत्मसाक्षात्काराचे कार्यक्रम घेऊन श्री माताजींनी पाहिलेले स्वप्न साकार
                      करण्याचा प्रामाणिक प्रयत्न करण्याचे आवाहन येथे करण्यात आले आहे.
                    </p>
                  </div>

                  <div className="mt-3 space-y-2 text-xs md:text-sm text-muted-foreground font-devanagari leading-relaxed">
                    <p className="font-semibold text-foreground">चैतन्य रथ</p>
                    <p>
                      २ एप्रिल २०२२ पासून महाराष्ट्रातील ३ विभागांत (विदर्भ, मराठवाडा व उत्तर महाराष्ट्र, तसेच
                      पश्चिम महाराष्ट्र व कोकण विभाग) सहज प्रचारासाठी चैतन्य रथ कार्यरत राहणार आहे. एप्रिल, मे व
                      जून या ३ महिन्यांत संपूर्ण महाराष्ट्रात एक लाख साधकांना आत्मसाक्षात्कार मिळावा अशी शुद्ध
                      इच्छा श्री माताजींच्या चरणी अर्पण करण्याचे आवाहन केले आहे.
                    </p>
                    <p>
                      दररोज सकाळी विविध संस्था, सार्वजनिक ठिकाणी आणि सायंकाळी सार्वजनिक कुंडलिनी जागृतीचे कार्यक्रम
                      आयोजित करण्याचे सुचवलेले आहे; रविवारी संध्याकाळी सहज संगीताचा समावेश असलेले कार्यक्रम
                      घेण्याचे मार्गदर्शन केले आहे.
                    </p>
                  </div>

                  <div className="mt-3 space-y-2 text-xs md:text-sm text-muted-foreground font-devanagari leading-relaxed">
                    <p className="font-semibold text-foreground">ऑनलाईन साप्ताहिक ध्यानकेंद्र</p>
                    <p>
                      नविन साधकांना जागृती दिल्यानंतर सहजयोग शिकण्यासाठी Learning Sahaja Yoga या YouTube चॅनेलवरून
                      दर शनिवारी सायं. ६.३० वा. प्रतिष्ठान, पुणे येथून ऑनलाईन साप्ताहिक ध्यानकेंद्राचे थेट प्रसारण
                      होणार असल्याची माहिती देण्यात आली आहे.
                    </p>
                  </div>

                  <div className="mt-3 space-y-2 text-xs md:text-sm text-muted-foreground font-devanagari leading-relaxed">
                    <p className="font-semibold text-foreground">श्री महालक्ष्मी पूजा 2022</p>
                    <p>
                      आंतरराष्ट्रीय दिवाळी पूजा महोत्सव आणि सहज विवाह २८, २९ आणि ३० ऑक्टोबर २०२२ रोजी नागपूर
                      अकॅडमी येथे आयोजित करण्यात आले आहेत. प्रत्येक जिल्ह्याला आयोजनातील विविध जबाबदाऱ्या दिल्या
                      असून सर्वांनी स्वयंसेवक म्हणून कार्यात सक्रिय सहभागी व्हावे असे आवाहन करण्यात आले आहे.
                    </p>
                    <p>
                      जय श्री माताजी · श्री विकास जुंदरे, राज्य समन्वयक, महाराष्ट्र राज्य सहजयोग समिती (दिनांक २
                      एप्रिल २०२२)
                    </p>
                  </div>
                </article>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </Layout>
  );
};

export default MahitiPatrakPage;

