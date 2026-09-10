import Layout from "@/components/Layout";
import HeroSlider from "@/components/HeroSlider";
import AboutSection from "@/components/AboutSection";
import ExploreSection from "@/components/ExploreSection";
import CenterFinderSection from "@/components/CenterFinderSection";
import MaharashtraOverviewSection from "@/components/MaharashtraOverviewSection";
import ExamWorkshopBanner from "@/components/ExamWorkshopBanner";

const Index = () => (
  <Layout>
    <HeroSlider />
    <AboutSection />
    <MaharashtraOverviewSection />
    <ExploreSection />
    <ExamWorkshopBanner />
    <CenterFinderSection />
  </Layout>
);

export default Index;
