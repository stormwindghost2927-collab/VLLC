import { Layout } from "@/components/layout/Layout.jsx";
import { Hero } from "@/components/sections/Hero.jsx";
import { Services } from "@/components/sections/Services.jsx";
import { Stats } from "@/components/sections/Stats.jsx";
import { About } from "@/components/sections/About.jsx";
import { Testimonials } from "@/components/sections/Testimonials.jsx";
import { CTA } from "@/components/sections/CTA.jsx";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <Services />
      <Stats />
      <About />
      <Testimonials />
      <CTA />
    </Layout>
  );
};

export default Index;
