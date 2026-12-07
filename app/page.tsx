import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { PlatformShowcase } from "@/components/sections/PlatformShowcase";
import { Benefits } from "@/components/sections/Benefits";
import { Roadmap } from "@/components/sections/Roadmap";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { EarlyAccess } from "@/components/sections/EarlyAccess";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PlatformShowcase />
        <Features />
        <Benefits />
        <Roadmap />
        <Pricing />
        <FAQ />
        <EarlyAccess />
      </main>
      <Footer />
    </>
  );
}
