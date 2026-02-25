const AboutSection = () => (
  <section id="about" className="py-20 bg-background">
    <div className="max-w-6xl mx-auto px-4 lg:px-6">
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

          <div className="space-y-4">
            <p className="text-muted-foreground leading-relaxed font-devanagari text-sm">
              सहज योगाच्या प्रणेत्या श्रीमाताजी निर्मला देवी यांचा जन्म २१ मार्च १९२३ रोजी छिंदवाडा येथे, पैठणच्या शालिवाहन कुळात मध्यान्ह वेळी झाला. छिंदवाडा शहर भारताच्या मध्यभागी असून २१ मार्च रोजी दिवस व रात्र समान असतात.
            </p>
            <p className="text-muted-foreground leading-relaxed font-devanagari text-sm">
              थोड्या मोठ्या झाल्यावर श्री माताजी गांधीजींच्या आश्रमात जात असत. त्यांनी स्वातंत्र्यलढ्यात भाग घेतला होता. ७ एप्रिल १९४७ रोजी भारतीय प्रशासन सेवेतील अधिकारी श्री चन्द्रिका प्रसाद श्रीवास्तव यांच्याशी त्या विवाहबद्ध झाल्या.
            </p>
            <p className="text-muted-foreground leading-relaxed font-devanagari text-sm">
              दिनांक ५ मे १९७० रोजी विश्वाचे सहस्त्रार उघडल्यामुळे सामूहिक आत्मसाक्षात्कार आणि कुंडलिनी जागृती या गोष्टी सहज शक्य झाल्या.
            </p>
          </div>

          {/* Stats row */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { number: "140+", label: "देश" },
              { number: "1970", label: "स्थापना वर्ष" },
              { number: "∞", label: "ध्यानार्थी" },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-4 bg-section-alt rounded-xl">
                <div className="text-2xl font-bold text-gradient">{stat.number}</div>
                <div className="text-xs text-muted-foreground font-devanagari mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
