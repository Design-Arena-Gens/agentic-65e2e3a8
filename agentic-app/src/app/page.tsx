import { Contact } from "@/components/Contact";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { Navigation } from "@/components/Navigation";
import { Packages } from "@/components/Packages";
import { Planner } from "@/components/Planner";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { Workflow } from "@/components/Workflow";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-24 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[120px]" />
        <div className="absolute right-10 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>
      <Navigation />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-24 md:gap-20 md:pt-32">
        <HeroSection />
        <Highlights />
        <Services />
        <Workflow />
        <Planner />
        <Packages />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
