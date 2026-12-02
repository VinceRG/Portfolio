import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const project = projects.find((item) => item.id === params.slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Vince Gonato`,
    description: project.description,
  };
}

export default function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = projects.find((item) => item.id === params.slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projects
    .filter((item) => item.id !== project.id)
    .slice(0, 3);

  return (
    <main className="min-h-screen">
      <section className="px-4 py-8 bg-bg-secondary border-b border-border">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/projects"
            className="text-accent-green hover:opacity-80 transition flex items-center gap-2"
          >
            <span aria-hidden="true">←</span> Back to Projects
          </Link>
        </div>
      </section>

      <section className="scroll-reveal px-4 py-12 max-w-4xl mx-auto">
        <div className="relative w-full min-h-64 md:min-h-96 overflow-hidden bg-bg-primary flex items-center justify-center border border-border">
          {project.image ? (
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${project.image}`}
              alt={`${project.title} project preview`}
              fill
              sizes="(max-width: 768px) 100vw, 896px"
              className="object-contain"
              priority
            />
          ) : (
            <div className="w-full min-h-64 md:min-h-96 bg-gradient-to-br from-accent-beige to-bg-secondary p-8 flex flex-col justify-end">
              <p className="text-xs uppercase tracking-widest text-accent-green mb-3">
                Project overview
              </p>
              <p className="text-3xl md:text-4xl font-display text-text-dark">
                {project.title}
              </p>
              <p className="text-text-muted mt-3">
                {project.techStack.join(" · ")}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="scroll-reveal px-4 py-12 max-w-4xl mx-auto">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <p className="text-sm text-accent-green font-semibold bg-accent-green/10 px-3 py-1 rounded-full">
              {project.status}
            </p>
          </div>
          <h1 className="text-4xl md:text-5xl font-display text-text-dark mb-2">
            {project.title}
          </h1>
          <p className="text-2xl text-text-muted">{project.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div>
            <h2 className="text-2xl font-display text-text-dark mb-4">
              The Problem
            </h2>
            <p className="text-text-muted text-lg leading-relaxed">
              {project.problem}
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-display text-text-dark mb-4">
              My Solution
            </h2>
            <p className="text-text-muted text-lg leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mb-16 pb-16 border-b border-border">
          <h2 className="text-2xl font-display text-text-dark mb-6">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-3">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-accent-blue/10 text-text-dark rounded-lg border border-border font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-16 pb-16 border-b border-border">
          <h2 className="text-2xl font-display text-text-dark mb-6">
            Key Features
          </h2>
          <ul className="space-y-3">
            {project.keyFeatures.map((feature) => (
              <li key={feature} className="text-text-muted flex gap-3">
                <span className="text-accent-green flex-shrink-0" aria-hidden="true">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-16 pb-16 border-b border-border">
          <h2 className="text-2xl font-display text-text-dark mb-6">
            What I Learned
          </h2>
          <ul className="space-y-3">
            {project.learnings.map((learning) => (
              <li key={learning} className="text-text-muted flex gap-3">
                <span className="text-accent-green flex-shrink-0" aria-hidden="true">•</span>
                <span>{learning}</span>
              </li>
            ))}
          </ul>
        </div>

        {(project.github || project.liveDemo) && (
          <div className="flex flex-wrap gap-4 mb-16">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-text-dark text-bg-primary rounded-lg hover:bg-accent-green transition font-semibold"
              >
                View on GitHub
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-bg-secondary text-text-dark rounded-lg hover:bg-accent-beige transition font-semibold border border-border"
              >
                Live Demo
              </a>
            )}
          </div>
        )}
      </section>

      {relatedProjects.length > 0 && (
        <section className="scroll-reveal px-4 py-16 bg-bg-secondary border-t border-border">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display text-text-dark mb-12">
              Related Projects
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((relatedProject) => (
                <Link
                  key={relatedProject.id}
                  href={`/projects/${relatedProject.id}`}
                  className="group"
                >
                  <div className="bg-surface border border-border rounded-lg overflow-hidden h-full hover:border-accent-green/60 transition-all p-6 flex flex-col">
                    <h3 className="text-lg font-display text-text-dark mb-2 group-hover:text-accent-green transition line-clamp-2">
                      {relatedProject.title}
                    </h3>
                    <p className="text-sm text-text-muted mb-4 line-clamp-2">
                      {relatedProject.subtitle}
                    </p>
                    <p className="text-accent-green font-semibold text-sm mt-auto">
                      View project <span aria-hidden="true">→</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
