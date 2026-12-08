import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Play, Sparkles } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { ProjectItem } from "@/types/project";

interface ProjectCardProps {
  project: ProjectItem;
  featuredMode?: boolean;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="bento-card relative cursor-pointer rounded-2xl p-5 sm:p-6 flex flex-col justify-between group">
      <div>
        {/* Cover Image */}
        {project.thumbnailUrl && (
          <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden mb-5 bg-zinc-950 border border-white/[0.07] group-hover:border-cyan-500/30 transition-colors">
            <Image
              src={project.thumbnailUrl}
              alt={project.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity" />
          </div>
        )}

        {/* Title (stretched link covers the entire card) */}
        <div className="flex items-baseline justify-between gap-3 mb-2.5">
          <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
            <Link
              href={`/progetti/${project.slug}`}
              className="inline-flex items-center gap-1.5 after:absolute after:inset-0 after:z-0 focus:outline-none"
            >
              <span>{project.title}</span>
            </Link>
          </h3>
          {project.status && (
            <span className="relative z-10 text-[11px] font-mono text-amber-400/90 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md shrink-0">
              {project.status}
            </span>
          )}
        </div>

        {/* Concise description */}
        <p className="text-zinc-400 text-sm leading-relaxed mb-5">
          {project.summary}
        </p>

        {/* Key tech tags (max 4) */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-[11px] font-mono text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
        <div className="relative z-10 flex items-center gap-3.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
            >
              <span>{project.liveLabel ?? "Live"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Code</span>
            </a>
          )}
          {project.videoUrl && (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-zinc-400 hover:text-cyan-400 transition-colors"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Video</span>
            </a>
          )}
          {project.devpostUrl && (
            <a
              href={project.devpostUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-zinc-400 hover:text-cyan-400 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Devpost</span>
            </a>
          )}
        </div>

        <span className="inline-flex items-center gap-1 text-zinc-200 group-hover:text-cyan-400 font-medium transition-colors">
          <span>Details</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </article>
  );
}
