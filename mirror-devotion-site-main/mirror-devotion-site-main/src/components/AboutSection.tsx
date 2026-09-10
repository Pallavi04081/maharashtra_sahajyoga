const facts = [
  { value: "१९२३", label: "जन्म · छिंदवाडा" },
  { value: "५ मे १९७०", label: "सहस्त्रार उघडले" },
  { value: "२०११", label: "महानिर्वाण" },
];

const AboutSection = () => (
  <section id="about" className="relative py-20 bg-background overflow-hidden scroll-mt-20">
    <div className="absolute -top-16 -left-16 w-72 h-72 bg-gradient-to-br from-primary/10 via-amber-300/10 to-transparent blur-3xl pointer-events-none" />
    <div className="max-w-6xl mx-auto px-4 lg:px-6 relative">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        {/* Image side */}
        <div className="lg:w-2/5 flex justify-center">
          <div className="relative">
            <div className="absolute -inset-4 gradient-primary rounded-2xl opacity-10 blur-xl" />
            <div className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-card">
              <img
                src="/images/maa.png"
                alt="श्री माताजी निर्मला देवी"
                className="w-72 h-72 md:w-80 md:h-80 object-contain bg-card"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 gradient-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg text-xs font-semibold">
              1923 - 2011
            </div>
          </div>
        </div>

        {/* Content side */}
        <div className="lg:w-3/5">
          <div className="section-divider mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold font-devanagari text-foreground mb-2">
            श्री माताजी परिचय
          </h2>
          <h3 className="text-xl font-semibold font-devanagari text-gradient mb-6">
            सहजयोग
          </h3>

          <div className="grid grid-cols-3 gap-3 mb-6">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-border bg-card/80 px-3 py-3 text-center card-hover"
              >
                <p className="font-devanagari font-bold text-primary text-sm md:text-base">{fact.value}</p>
                <p className="font-devanagari text-[11px] md:text-xs text-muted-foreground mt-0.5">{fact.label}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <p className="text-muted-foreground leading-relaxed font-devanagari text-sm">
              सहज योगाच्या प्रणेत्या श्रीमाताजी निर्मला देवी यांचा जन्म २१ मार्च १९२३ रोजी छिंदवाडा येथे, पैठणच्या शालिवाहन कुळात मध्यान्ह वेळी झाला. छिंदवाडा शहर भारताच्या मध्यभागी असून २१ मार्च रोजी दिवस व रात्र समान असतात. असे हे संतुलन योगायोग नसून ते नियतीचे कार्य होते. श्री माताजींचा जन्म हे अवतरण होते आणि भृगु ऋषींनी याविषयीची भविष्यवाणी दोन हजार वर्षांपूर्वीच केली होती. त्यांचे बालपण अतिशय आनंदात गेले.
            </p>
            <p className="text-muted-foreground leading-relaxed font-devanagari text-sm">
              थोड्या मोठ्या झाल्यावर श्री माताजी गांधीजींच्या आश्रमात जात असत. गांधीजींच्या त्या लाडक्या होत्या. त्यांनी स्वातंत्र्यलढ्यात भाग घेतला होता. त्या लाहोरच्या वैद्यकीय महाविद्यालयात शिक्षण घेत होत्या. मात्र ब्रिटिशांच्या रोषामुळे ते अपूर्ण राहिले. ७ एप्रिल १९४७ रोजी भारतीय प्रशासन सेवेतील अधिकारी श्री चन्द्रिका प्रसाद श्रीवास्तव यांच्याशी त्या विवाहबद्ध झाल्या. या काळात धर्म मार्तंड व स्वतःला भगवान म्हणून घेणाऱ्यांनी सर्व ताबा घेतला होता. त्यांचे उद्देश व आचरण यामध्ये फरक होता.
            </p>
            <p className="text-muted-foreground leading-relaxed font-devanagari text-sm">
              सर्वसामान्य माणसे यामुळे द्विधा मनस्थितीत अडकायचे. पूर्वेकडे संस्कारांचा प्रश्न होता आणि पश्चिमेकडे अहंकाराचा प्रश्न होता. परिस्थितीचा आढावा घेऊन श्री माताजी विचार करीत होत्या की असंख्य साधकांना आत्मसाक्षात्कार कसा देता येईल? यासाठी त्या गुजरात राज्यातील नारगोळ येथे गेल्या. तेथे समुद्रकिनारी रात्रभर तपश्चर्या केली आणि सहस्रार उघडले. ही एक दैवी घटना होती. दिनांक ५ मे १९७० रोजी विश्वाचे सहस्त्रार उघडल्यामुळे सामूहिक आत्मसाक्षात्कार आणि कुंडलिनी जागृती या गोष्टी सहज शक्य झाल्या.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
