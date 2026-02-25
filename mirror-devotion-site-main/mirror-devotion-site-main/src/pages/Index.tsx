import Layout from "@/components/Layout";
import HeroSlider from "@/components/HeroSlider";
import AboutSection from "@/components/AboutSection";
import EventsSection from "@/components/EventsSection";
import ExamWorkshopBanner from "@/components/ExamWorkshopBanner";
import CenterFinderSection from "@/components/CenterFinderSection";

const Index = () => (
  <Layout>
    <HeroSlider />
    <AboutSection />
    <EventsSection />
    <ExamWorkshopBanner />
    <CenterFinderSection />
  </Layout>
);

export default Index;
