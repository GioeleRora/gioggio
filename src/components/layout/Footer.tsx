import { Mail, ArrowUpRight, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { profileData } from "@/data/profile";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer id="contact" className="scroll-mt-20 border-t border-white/[0.06] bg-[#06070a] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-cyan-500/10 blur-[90px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-zinc-900 border border-white/[0.08] text-cyan-400">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <span className="font-mono font-bold text-base text-zinc-100 block leading-none">
                gioele<span className="text-cyan-400">.dev</span>
              </span>
              <span className="text-xs text-zinc-500">{profileData.location}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${profileData.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-zinc-200 hover:text-white hover:border-cyan-500/40 transition-colors"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>{profileData.email}</span>
            </a>

            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-zinc-200 hover:text-white hover:border-cyan-500/40 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-zinc-200 hover:text-white hover:border-cyan-500/40 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4 text-cyan-400" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex items-center justify-between text-xs font-mono text-zinc-500">
          <p>© {currentYear} Gioele Rora</p>
          <p>Next.js · Tailwind · Vercel</p>
        </div>
      </div>
    </footer>
  );
}
