import Layout from "@/components/Layout";
import HeroSlider from "@/components/HeroSlider";
import AboutSection from "@/components/AboutSection";
import CenterFinderSection from "@/components/CenterFinderSection";
import MaharashtraOverviewSection from "@/components/MaharashtraOverviewSection";

const Index = () => (
  <Layout>
    <HeroSlider />
    <AboutSection />
    <MaharashtraOverviewSection />
    <CenterFinderSection />
  </Layout>
);

export default Index;
