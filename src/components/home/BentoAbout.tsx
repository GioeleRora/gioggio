import { Award, MapPin } from "lucide-react";
import { profileData } from "@/data/profile";
import { skillGroups } from "@/data/skills";

export function BentoAbout() {
  return (
    <section id="about" className="scroll-mt-20 py-20 px-4 sm:px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-10">
        About
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Bio & Honors */}
        <div className="lg:col-span-5 bento-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
            {profileData.fullBio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <p className="text-zinc-400 text-sm">
              Member of <strong className="text-zinc-200 font-medium">IEEE-HKN</strong> (Mu Nu Chapter), 1st Place at{" "}
              <strong className="text-zinc-200 font-medium">HackTurin</strong>, AGESCI Scout Unit Leader, and alpine volunteer with Operazione Mato Grosso.
            </p>
          </div>

          <div className="pt-5 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              {profileData.location}
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <Award className="w-3.5 h-3.5" />
              IEEE-HKN
            </span>
          </div>
        </div>

        {/* Consolidated Tech Stack */}
        <div className="lg:col-span-7 bento-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          {skillGroups.map((group) => (
            <div key={group.id}>
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`px-3 py-1 rounded-lg text-xs font-mono transition-colors ${
                      skill.highlight
                        ? "bg-cyan-500/10 text-cyan-200 border border-cyan-500/25"
                        : "bg-white/[0.03] text-zinc-300 border border-white/[0.07]"
                    }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
