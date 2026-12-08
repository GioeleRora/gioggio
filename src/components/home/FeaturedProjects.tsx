import { ProjectCard } from "@/components/projects/ProjectCard";
import { projectsData } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <section id="projects" className="scroll-mt-20 py-20 px-4 sm:px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-10">
        Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projectsData.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
