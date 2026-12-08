import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { BentoAbout } from "@/components/home/BentoAbout";
import { ExperienceTimeline } from "@/components/home/ExperienceTimeline";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />

      {/* Main Content Flow: Projects first, then About & Stack, then Experience */}
      <div className="relative overflow-hidden tech-section-pattern">
        <div className="absolute top-[6%] -left-32 w-[520px] h-[420px] bg-cyan-500/[0.045] rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-[38%] -right-32 w-[540px] h-[440px] bg-amber-500/[0.04] rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-[74%] -left-24 w-[500px] h-[400px] bg-emerald-500/[0.035] rounded-full blur-[150px] pointer-events-none" />

        <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#08090d] to-transparent pointer-events-none" />

        <div className="relative z-10">
          <FeaturedProjects />
          <BentoAbout />
          <ExperienceTimeline />
        </div>
      </div>
    </div>
  );
}
