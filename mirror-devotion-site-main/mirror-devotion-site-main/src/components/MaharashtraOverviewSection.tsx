import { Sparkles, Activity, SunMedium, Quote } from "lucide-react";

const MaharashtraOverviewSection = () => (
  <section className="relative py-20 gradient-section overflow-hidden">
    <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-gradient-to-tr from-primary/10 via-orange-300/10 to-transparent blur-3xl pointer-events-none" />
    <div className="max-w-6xl mx-auto px-4 lg:px-6 relative">
      <div className="space-y-10 md:space-y-12">
        <div className="max-w-3xl">
          <div className="section-divider mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold font-devanagari text-foreground mb-3">
            सहजयोग म्हणजे काय?
          </h2>
          <p className="text-muted-foreground text-sm md:text-base font-devanagari leading-relaxed mb-4">
            सहजयोग हा श्री माताजी निर्मला देवी यांनी १९७० साली जगाला दिलेला ध्यानमार्ग आहे. यामध्ये
            आपल्या भीतर असलेली कुंडलिनी ऊर्जा स्वयमेव जागृत होऊन सात चक्रांमधून वर चढते आणि सहस्त्रार
            चक्र उघडते. या अनुभूतीला आत्मसाक्षात्कार म्हणतात — डोक्यावर थंड हवेचा प्रसाद आणि अंतरी शांत,
            निःशब्द आनंद.
          </p>
          <p className="text-muted-foreground text-sm md:text-base font-devanagari leading-relaxed">
            नियमित ध्यानाने आपण आपल्या विचारांवर व भावनांवर सहज नियंत्रण मिळवू शकतो, ताणतणाव कमी होतो,
            चित्त स्थिर होते आणि दैनंदिन जीवनात संतुलन व समाधानाची अनुभूती वाढते. सहजयोगात काहीही करावे
            लागत नाही — फक्त वर्तमान क्षणात शांत बसून आपल्या आत असलेल्या शक्तीला कार्य करू द्यायचे असते.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="bg-card rounded-2xl border border-border p-5 shadow-sm card-hover flex flex-col h-full">
            <div className="inline-flex items-center justify-center rounded-xl bg-primary/10 text-primary p-2.5 mb-3">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-foreground mb-1 text-sm md:text-base font-devanagari">
              आत्मसाक्षात्कार
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground font-devanagari leading-relaxed">
              कुंडलिनी जागृतीमुळे आपल्या चक्रांमध्ये प्रकाश येतो आणि आपण स्वतःच्या व इतरांच्या सूक्ष्म
              स्थितीचा अनुभव कंपनांच्या स्वरूपात घेऊ शकतो.
            </p>
          </div>

          <div className="bg-card rounded-2xl border border-border p-5 shadow-sm card-hover flex flex-col h-full">
            <div className="inline-flex items-center justify-center rounded-xl bg-primary/10 text-primary p-2.5 mb-3">
              <Activity className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-foreground mb-1 text-sm md:text-base font-devanagari">
              चक्र आणि नाड्या
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground font-devanagari leading-relaxed">
              सूक्ष्म शरीरातील सात मुख्य चक्रे आणि तीन नाड्या (इडा, पिंगला, सुषुम्ना) आपल्या शारीरिक, मानसिक
              आणि भावनिक संतुलनाचे नियमन करतात.
            </p>
          </div>

          <div className="bg-card rounded-2xl border border-border p-5 shadow-sm card-hover flex flex-col h-full">
            <div className="inline-flex items-center justify-center rounded-xl bg-primary/10 text-primary p-2.5 mb-3">
              <SunMedium className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-foreground mb-1 text-sm md:text-base font-devanagari">
              दैनंदिन ध्यान साधना
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground font-devanagari leading-relaxed">
              सकाळ-संध्याकाळ काही मिनिटे सहजयोग ध्यान केल्याने विचार शांत होतात, प्रतिकूलतेतही आपण
              समतोल व आनंदी राहू शकतो.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-card border border-border shadow-sm p-6 md:p-7 flex flex-col md:flex-row gap-4 md:gap-6 items-start">
          <div className="inline-flex items-center justify-center rounded-xl bg-primary/10 text-primary p-3 shrink-0">
            <Quote className="h-6 w-6" />
          </div>
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground text-sm md:text-base font-devanagari">
              श्री माताजींचे विचार
            </h3>
            <ul className="space-y-2.5 text-xs md:text-sm text-muted-foreground font-devanagari leading-relaxed">
              <li>“ध्यान म्हणजे भूतकाळ व भविष्यकाळातून बाहेर पडून वर्तमान क्षणात स्थिर होणे.”</li>
              <li>“तुम्ही स्वतःचा प्रकाश व्हायला हवेत — आतला दीप जागृत झाला की अंधार आपोआप नाहीसा होतो.”</li>
              <li>“हृदय शांत झाले की सहज आनंद प्रकट होतो; तोच खरी अध्यात्मिक संपत्ती आहे.”</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default MaharashtraOverviewSection;

