import "./home.css";
import Smooth from "@/components/preview/Smooth";
import Hero from "@/components/preview/Hero";
import { Collage, Events, Investors, Numbers, Speakers, Sponsors, SunFooter } from "@/components/preview/Sections";

export default function Home() {
  return (
    <div className="pv-root relative w-full">
      <link
        rel="stylesheet"
        href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&f[]=satoshi@400,500,700&display=swap"
        {...{ precedence: "default" }}
      />
      <Smooth />
      <Hero />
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
