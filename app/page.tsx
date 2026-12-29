import type { Metadata } from "next";
import "./home.css";
import { clash, general } from "@/lib/fonts";
import { pageMeta } from "@/lib/seo";
import PhoenixHero from "@/components/Hero";
import SummitStory from "@/components/preview/Hero";
import Motion from "@/components/preview/MotionStarter";
import { Collage, Events, Investors, Numbers, Speakers, Sponsors, SunFooter } from "@/components/preview/Sections";

export const metadata: Metadata = pageMeta({
  title: "IIT BHU Varanasi: E-Summit'27",
  description:
    "E-Summit'27 is the annual startup summit of IIT (BHU) Varanasi by E-Cell. Three days of founders, investors, a startup expo and ten competitions in March 2027.",
  path: "/",
});

export default function Home() {
  return (
    <div className={`pv-root relative w-full ${clash.variable} ${general.variable}`}>
      <Motion />
      <PhoenixHero>
        <SummitStory />
      </PhoenixHero>
      <Collage />
      <Numbers />
      <Events />
      <Speakers />
      <Sponsors />
      <Investors />
      <SunFooter />
    </div>
  );
}
