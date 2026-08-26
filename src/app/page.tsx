import Header from "@/modules/components/Header";
import Marq from "@/modules/components/Marq";
import ExperienceFeatures from "@/modules/ExperienceFeatures";
import Pricing from "@/modules/Pricing";
import Productivity from "@/modules/Productivity";
import Testimonial from "@/modules/Testimonial";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <Header />
      <Marq/>
      <Productivity/>
      <ExperienceFeatures/>
      <Testimonial/>
      <Pricing/>
    </div>
  );
}
