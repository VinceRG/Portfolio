import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen">
      <section className="scroll-reveal px-4 py-16 max-w-6xl mx-auto">
        <p className="text-xs font-display tracking-widest text-text-muted uppercase mb-4">
          Selected work
        </p>
        <h1 className="text-4xl md:text-5xl font-display text-text-dark mb-4">
          Projects
        </h1>
        <p className="text-xl text-text-muted mb-8 max-w-2xl">
          A selection of software, machine learning, and IoT projects.
        </p>
      </section>

      <section className="px-4 pb-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group scroll-reveal rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-green"
            >
              <article className="bg-surface border border-border rounded-lg overflow-hidden h-full hover:border-accent-green/60 hover:shadow-lg transition-all flex flex-col">
                <div className="relative w-full h-48 bg-bg-primary overflow-hidden flex items-center justify-center">
                  {project.image ? (
                    <Image
                      src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${project.image}`}
                      alt={`${project.title} project preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-accent-beige to-bg-secondary p-6 flex flex-col justify-end">
                      <p className="text-xs uppercase tracking-widest text-accent-green mb-2">
                        Project overview
                      </p>
                      <p className="text-lg font-display text-text-dark">
                        {project.title}
                      </p>
                      <p className="text-xs text-text-muted mt-2">
                        {project.techStack.slice(0, 3).join(" · ")}
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-4">
                    <p className="text-xs text-accent-green font-semibold bg-accent-green/10 px-2 py-1 rounded w-fit mb-3">
                      {project.status}
                    </p>
                    <h2 className="text-xl font-display text-text-dark mb-1 group-hover:text-accent-green transition line-clamp-2">
                      {project.title}
                    </h2>
                    <p className="text-sm text-text-muted mb-3 line-clamp-1">
                      {project.subtitle}
                    </p>
                    <p className="text-text-muted text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-bg-secondary text-text-muted text-xs rounded border border-border"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="px-2 py-1 bg-bg-secondary text-text-muted text-xs rounded border border-border">
                          +{project.techStack.length - 3}
                        </span>
                      )}
                    </div>

                    <p className="text-accent-green font-semibold text-sm flex items-center gap-1">
                      View details <span aria-hidden="true">→</span>
                    </p>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
