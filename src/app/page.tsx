import Hero from "@/modules/components/Hero";
import Pricing from "@/modules/Pricing";
import Testimonial from "@/modules/Testimonial";
import OnboardingFlow from "@/modules/OnboardingFlow";
import FeatureGrid from "@/modules/FeatureGrid";
import Tools from "@/modules/Tools";
import FAQ from "@/modules/Faq";


export default function Home() {
  return (
    <div className="">
      <Hero/>
      <OnboardingFlow/>
      <FeatureGrid/>
      <Testimonial/>
      <Pricing/>
      <Tools/>
      <FAQ/>
    </div>
  );
}
