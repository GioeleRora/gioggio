import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cvData } from "@/data/cv";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="scroll-mt-20 py-20 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="flex items-baseline justify-between gap-4 mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Experience
        </h2>
        <Link
          href="/cv"
          className="inline-flex items-center gap-1 text-sm font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <span>Full CV</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Clean vertical timeline */}
      <div className="relative pl-6 border-l border-white/[0.08] space-y-6 mb-16">
        {cvData.workExperiences.map((exp, index) => (
          <div key={index} className="relative">
            {/* Timeline dot */}
            <span
              className={`absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border-2 border-[#08090d] ${
                exp.current ? "bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.7)]" : "bg-zinc-500"
              }`}
            />

            <div className="bento-card rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <h3 className="text-base sm:text-lg font-bold text-white">{exp.role}</h3>
                  <span className="text-sm text-cyan-400 font-medium">{exp.company}</span>
                </div>
                <span className="font-mono text-xs text-zinc-500 shrink-0">{exp.period}</span>
              </div>

              <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
                {exp.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Compact Education Grid */}
      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-6">
        Education
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {cvData.education.map((edu, index) => (
          <div key={index} className="bento-card rounded-2xl p-5 flex flex-col justify-between gap-3">
            <div>
              <span className="text-xs font-mono text-zinc-500 block mb-1.5">{edu.period}</span>
              <h4 className="text-base font-bold text-white leading-snug mb-1">{edu.degree}</h4>
              <span className="text-xs text-cyan-400 block mb-2.5">{edu.institution}</span>
              {edu.description && (
                <p className="text-xs text-zinc-400 leading-relaxed">{edu.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
