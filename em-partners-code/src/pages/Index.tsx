import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { ExpertisesSection } from "@/components/home/ExpertisesSection";
import { ApproachSection } from "@/components/home/ApproachSection";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ExpertisesSection />
      <ApproachSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
