import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Cpu, FileText, Mail, Trophy, Zap } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";
import { profileData } from "@/data/profile";

const heroHighlights = [
  {
    href: "/progetti/tapout-alarm",
    title: "TapOut",
    detail: "3D-printed NFC alarm & Android app",
    icon: Zap,
    iconBox: "bg-amber-500/12 border-amber-500/25 text-amber-300",
    hoverBorder: "hover:border-amber-400/40 hover:shadow-[0_12px_32px_-12px_rgba(245,158,11,0.22)]",
    arrowColor: "group-hover:text-amber-300",
  },
  {
    href: "/progetti/egg-edge-ai",
    title: "1st @ HackTurin",
    detail: "EGG — €100 Edge-AI traffic mesh",
    icon: Trophy,
    iconBox: "bg-cyan-500/12 border-cyan-500/25 text-cyan-300",
    hoverBorder: "hover:border-cyan-400/40 hover:shadow-[0_12px_32px_-12px_rgba(0,245,255,0.2)]",
    arrowColor: "group-hover:text-cyan-300",
  },
  {
    href: "/#experience",
    title: "Team Astra · IEEE-HKN",
    detail: "Lunar rover firmware & Honor Society",
    icon: Cpu,
    iconBox: "bg-emerald-500/12 border-emerald-500/25 text-emerald-300",
    hoverBorder: "hover:border-emerald-400/40 hover:shadow-[0_12px_32px_-12px_rgba(16,185,129,0.2)]",
    arrowColor: "group-hover:text-emerald-300",
  },
];

export function HeroSection() {
  return (
    <section className="relative lg:min-h-[calc(100vh-4.5rem)] flex items-center py-10 sm:py-16 px-4 sm:px-6 overflow-hidden tech-grid-bg">
      {/* Dual-tone ambient lighting: cool cyan left, warm amber right */}
      <div className="absolute -top-20 -left-20 w-[520px] h-[420px] bg-cyan-500/[0.11] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-12 -right-20 w-[500px] h-[420px] bg-amber-500/[0.11] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        {/* Top Row: Main Identity Card + Portrait Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Main Identity Card */}
          <div className="lg:col-span-8 hero-surface rounded-3xl p-7 sm:p-10 flex flex-col justify-between gap-8 relative overflow-hidden">
            {/* Subtle decorative geometric arc */}
            <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full border border-white/[0.05] pointer-events-none" />
            <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full border border-amber-400/[0.08] pointer-events-none" />

            {/* Top identity row */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-sm">
                <span className="font-semibold text-white tracking-tight">
                  {profileData.name} {profileData.surname}
                </span>
                <span className="text-zinc-600">·</span>
                <span className="font-mono text-xs text-zinc-400">{profileData.location}</span>
              </div>

              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>Open to internships</span>
              </span>
            </div>

            {/* Center Headline & Intro */}
            <div className="relative z-10 space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.06]">
                I build things that work{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-amber-200 to-amber-400">
                  in the real world.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
                {profileData.headline}
              </p>
            </div>

            {/* Bottom Actions */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <Button href="/#projects" size="md" variant="primary" className="rounded-xl px-5 py-2.5">
                  <span>Explore Projects</span>
                  <ArrowDown className="w-4 h-4" />
                </Button>

                <Button href="/cv" size="md" variant="outline" className="rounded-xl px-5 py-2.5">
                  <FileText className="w-4 h-4 text-amber-300" />
                  <span>CV</span>
                </Button>
              </div>

              <div className="flex items-center gap-1.5">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-400 hover:text-white hover:border-cyan-400/40 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${profileData.email}`}
                  aria-label="Email"
                  className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-400 hover:text-amber-300 hover:border-amber-400/40 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Portrait Card */}
          <div className="lg:col-span-4 relative group">
            <div className="absolute -inset-1 rounded-[1.65rem] bg-gradient-to-br from-cyan-500/25 via-transparent to-amber-500/30 blur-lg opacity-65 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="relative h-full min-h-[340px] sm:min-h-[380px] lg:min-h-0 rounded-3xl overflow-hidden bg-zinc-950 border border-white/[0.12] group-hover:border-amber-400/35 transition-colors duration-300">
              <Image
                src={profileData.avatarUrl || "/gioele.jpg"}
                alt={`${profileData.name} ${profileData.surname}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 340px"
                className="object-cover object-[center_20%] contrast-[1.04] saturate-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              {/* Subtle warm dark vignette to blend light backdrop into dark theme */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-[#08090d]/25 to-[#08090d]/15 pointer-events-none" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.08] rounded-3xl pointer-events-none" />

              {/* Bottom caption */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-sm font-semibold text-white leading-tight">
                  Politecnico di Torino
                </p>
                <p className="text-xs font-mono text-amber-300/90 mt-1">
                  B.Sc. Computer Engineering
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: 3 Clickable Identity Highlight Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mt-4 sm:mt-5">
          {heroHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className={`bento-card rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 group ${item.hoverBorder}`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${item.iconBox}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white truncate">{item.title}</p>
                    <p className="text-xs text-zinc-400 truncate mt-0.5">{item.detail}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${item.arrowColor}`}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
