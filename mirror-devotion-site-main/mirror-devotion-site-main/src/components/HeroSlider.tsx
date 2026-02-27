const HeroSlider = () => {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Hero Image */}
      <div className="relative h-[50vh] md:h-[70vh] lg:h-[80vh] w-full">
        <img
          src="/images/banner-hero.jpg"
          alt="श्री माताजी निर्मला देवी"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/40 to-transparent" />

        {/* Hero content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-xl">
              <div className="section-divider mb-4" />
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold font-devanagari text-card mb-3 leading-tight">
                महाराष्ट्र राज्य सहजयोग
              </h1>
              <p className="text-sm md:text-base text-card/80 leading-relaxed">
                श्री माताजी निर्मला देवी यांनी स्थापन केलेला सहज योग ध्यान मार्ग
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
