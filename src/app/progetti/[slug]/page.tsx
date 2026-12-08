import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Sparkles, Play } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { projectsData } from "@/data/projects";
import { Button } from "@/components/ui/Button";
import { ProjectOfficialSite } from "@/components/projects/ProjectOfficialSite";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found | Gioele Rora",
    };
  }

  return {
    title: `${project.title} | Gioele Rora`,
    description: project.summary,
  };
}

function getYouTubeEmbedUrl(url: string): string {
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (shortMatch && shortMatch[1]) {
    return `https://www.youtube-nocookie.com/embed/${shortMatch[1]}`;
  }
  const fullMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  if (fullMatch && fullMatch[1]) {
    return `https://www.youtube-nocookie.com/embed/${fullMatch[1]}`;
  }
  return url;
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
      {/* Back navigation */}
      <div className="mb-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Projects</span>
        </Link>
      </div>

      {/* Header */}
      <header className="mb-12 pb-8 border-b border-white/[0.07]">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            {project.title}
          </h1>
          {project.status && (
            <span className="text-xs font-mono text-amber-400 bg-amber-500/10 border border-amber-500/25 px-2.5 py-1 rounded-lg">
              {project.status}
            </span>
          )}
        </div>

        <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed mb-6">
          {project.summary}
        </p>

        {/* Actions */}
        {((project.liveUrl && !project.officialSite) ||
          project.devpostUrl ||
          project.videoUrl ||
          (project.repoUrls && project.repoUrls.length > 0) ||
          project.repoUrl) && (
          <div className="flex flex-wrap items-center gap-3 mb-6">
            {project.liveUrl && !project.officialSite && (
              <Button href={project.liveUrl} external variant="primary" size="md">
                <span>{project.liveLabel ?? "Live Demo"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            )}

            {project.devpostUrl && (
              <Button href={project.devpostUrl} external variant="outline" size="md">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Devpost</span>
              </Button>
            )}

            {project.videoUrl && (
              <Button href={project.videoUrl} external variant="outline" size="md">
                <Play className="w-4 h-4 fill-current text-rose-500" />
                <span>Video Pitch</span>
              </Button>
            )}

            {project.repoUrls && project.repoUrls.length > 0 ? (
              project.repoUrls.map((repo, idx) => (
                <Button key={idx} href={repo.url} external variant="outline" size="md">
                  <GithubIcon className="w-4 h-4" />
                  <span>{repo.label}</span>
                </Button>
              ))
            ) : (
              project.repoUrl && (
                <Button href={project.repoUrl} external variant="outline" size="md">
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </Button>
              )
            )}
          </div>
        )}

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07] text-xs font-mono text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* Video */}
      {project.videoUrl && (
        <section className="mb-14">
          <h2 className="text-xl font-bold text-white mb-4">Video</h2>
          <div className="bento-card rounded-2xl p-3 sm:p-4 overflow-hidden">
            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-zinc-950">
              <iframe
                src={getYouTubeEmbedUrl(project.videoUrl)}
                title={`${project.title} Video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </div>
        </section>
      )}

      {/* Official site summary */}
      {project.officialSite && <ProjectOfficialSite data={project.officialSite} />}

      {/* Gallery */}
      {project.screenshots && project.screenshots.length > 0 && (
        <section className="mb-14">
          <h2 className="text-xl font-bold text-white mb-6">Gallery</h2>

          <div
            className={`grid gap-5 ${
              project.screenshotAspect === "portrait"
                ? project.screenshots.length === 2
                  ? "grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto"
                  : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                : project.screenshots.length === 1
                ? "grid-cols-1"
                : "grid-cols-1 md:grid-cols-2"
            }`}
          >
            {project.screenshots.map((shot, idx) => (
              <div
                key={idx}
                className={`bento-card rounded-2xl p-4 flex flex-col justify-between group overflow-hidden ${
                  project.screenshotAspect !== "portrait" &&
                  idx === 0 &&
                  project.screenshots &&
                  project.screenshots.length % 2 !== 0 &&
                  project.screenshots.length > 1
                    ? "md:col-span-2"
                    : ""
                }`}
              >
                <div
                  className={`relative w-full rounded-xl overflow-hidden bg-zinc-950 border border-white/[0.07] mb-3.5 ${
                    project.screenshotAspect === "portrait"
                      ? project.slug === "tapout-alarm"
                        ? "aspect-[620/1386]"
                        : "aspect-[9/16]"
                      : "aspect-[16/10]"
                  }`}
                >
                  <Image
                    src={shot.url}
                    alt={shot.title}
                    fill
                    sizes={
                      project.screenshotAspect === "portrait"
                        ? project.screenshots && project.screenshots.length <= 2
                          ? "(max-width: 640px) 100vw, 450px"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                        : "(max-width: 768px) 100vw, 900px"
                    }
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white mb-1">{shot.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{shot.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Architecture & Overview */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
        <div className="bento-card rounded-2xl p-6 sm:p-7">
          <h2 className="text-lg font-bold text-white mb-4">Architecture</h2>
          <ul className="space-y-3 text-sm text-zinc-300">
            {project.architectureHighlights.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="text-cyan-400 font-mono mt-0.5">›</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bento-card rounded-2xl p-6 sm:p-7">
          <h2 className="text-lg font-bold text-white mb-4">Overview</h2>
          <p className="text-sm text-zinc-300 leading-relaxed">{project.fullDescription}</p>
        </div>
      </section>

      {/* What I Learned */}
      {project.takeaways && (
        <section className="mb-14">
          <div className="bento-card rounded-2xl p-6 sm:p-7 border-l-2 border-l-cyan-400/70">
            <h2 className="text-lg font-bold text-white mb-3">What I Learned</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {project.takeaways}
            </p>
          </div>
        </section>
      )}

      {/* Challenges */}
      {project.challengesAndSolutions.length > 0 && (
        <section className="mb-14">
          <h2 className="text-xl font-bold text-white mb-5">Challenges</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {project.challengesAndSolutions.map((item, idx) => (
              <div key={idx} className="bento-card rounded-2xl p-5 sm:p-6">
                <p className="text-sm font-semibold text-white mb-2">{item.challenge}</p>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.solution}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Navigation */}
      <div className="pt-8 border-t border-white/[0.07] flex items-center justify-between">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-mono text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Projects</span>
        </Link>

        <Button href="/#contact" variant="primary" size="sm">
          <span>Contact</span>
        </Button>
      </div>
    </div>
  );
}
