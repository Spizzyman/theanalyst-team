import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { WhoWeAre } from "@/components/sections/WhoWeAre";

export default function Home() {
  return (
    <main id="main" className="flex-1">
      <Hero />
      <WhoWeAre />
      <Services />
      <Faq />
    </main>
  );
}
