import Image from "next/image";
import { ArrowDown, FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { profileData } from "@/data/profile";

export function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center py-16 sm:py-24 px-4 sm:px-6 overflow-hidden tech-grid-bg">
      {/* Ambient lighting */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[340px] bg-cyan-500/12 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/4 w-[440px] h-[300px] bg-emerald-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start order-1">
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-tr from-cyan-500/30 via-emerald-500/20 to-purple-500/25 rounded-full blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <div className="relative p-2 rounded-full bg-gradient-to-b from-white/15 via-zinc-900/90 to-zinc-950 border border-white/15 shadow-2xl">
                <div className="relative w-52 h-52 sm:w-68 sm:h-68 lg:w-76 lg:h-76 rounded-full overflow-hidden bg-zinc-950 border border-white/10">
                  <Image
                    src={profileData.avatarUrl || "/gioele.jpg"}
                    alt={`${profileData.name} ${profileData.surname}`}
                    fill
                    priority
                    sizes="(max-width: 640px) 208px, (max-width: 1024px) 272px, 304px"
                    className="object-cover object-center contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Intro */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2">
            <div className="mb-5">
              <Badge variant="emerald" size="md" dot pulse>
                {profileData.statusBadge.text}
              </Badge>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-5 leading-[1.05]">
              {profileData.name}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-300">
                {profileData.surname}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 max-w-xl mb-8 leading-relaxed">
              {profileData.headline}
            </p>

            {/* CTAs + Quick Socials */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Button href="/#projects" size="lg" variant="primary">
                <span>Projects</span>
                <ArrowDown className="w-4 h-4" />
              </Button>

              <Button href="/cv" size="lg" variant="outline">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>CV</span>
              </Button>

              <div className="flex items-center gap-1.5 ml-1">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-400 hover:text-white hover:border-cyan-500/40 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${profileData.email}`}
                  aria-label="Email"
                  className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Key Facts */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-10 pt-7 border-t border-white/[0.08] w-full max-w-lg">
              {profileData.highlights.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center lg:items-start">
                  <span className="font-mono text-xl sm:text-2xl font-bold text-white">
                    {item.number}
                  </span>
                  <span className="text-xs text-zinc-400 mt-0.5">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
