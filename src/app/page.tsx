import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { Stats } from "@/components/home/stats";
import {
  AboutTeaser,
  FeaturedWork,
  HowIWork,
  ServicesPreview,
} from "@/components/home/sections";
import { ProcessFlow } from "@/components/home/process";
import { PathBuilder } from "@/components/home/path-builder";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PathBuilder />
      <Marquee />
      <Stats />
      <AboutTeaser />
      <ServicesPreview />
      <FeaturedWork />
      <HowIWork />
      <ProcessFlow />
    </>
  );
}
