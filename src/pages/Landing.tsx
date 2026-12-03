import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { FarmerShowcase } from "@/components/landing/FarmerShowcase";
import { Features } from "@/components/landing/Features";
import { Process } from "@/components/landing/Process";
import { Finale } from "@/components/landing/Finale";
import "@/styles/landing.css";

export default function Landing() {
  return (
    <div className="km-landing relative min-h-screen overflow-x-hidden bg-[#04120c]">
      <Navbar />
      <main>
        <Hero />
        <FarmerShowcase />
        <Features />
        <Process />
        <Finale />
      </main>
    </div>
  );
}
