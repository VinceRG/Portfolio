import Link from "next/link";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="px-4 py-16 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          All Projects
        </h1>
        <p className="text-xl text-slate-400 mb-8 max-w-2xl">
          Full-stack systems, ML models, and IoT devices — everything I've
          built and shipped.
        </p>
      </section>

      {/* Projects Grid */}
      <section className="px-4 pb-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group"
            >
              <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg overflow-hidden h-full hover:bg-slate-800/50 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all flex flex-col">
                {/* Project Image */}
                <div className="relative w-full h-48 bg-gradient-to-br from-slate-700 to-slate-900 overflow-hidden flex items-center justify-center border-b border-slate-700/50">
                  <span className="text-slate-500">[Screenshot]</span>
                </div>

                {/* Project Info */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-4">
                    <p className="text-xs text-blue-400 font-semibold bg-blue-400/10 px-2 py-1 rounded w-fit mb-3">
                      {project.status}
                    </p>
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition line-clamp-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-400 mb-3 line-clamp-1">
                      {project.subtitle}
                    </p>
                    <p className="text-slate-300 text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-slate-700/50 text-slate-300 text-xs rounded border border-slate-600/50"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="px-2 py-1 bg-slate-700/50 text-slate-400 text-xs rounded border border-slate-600/50">
                          +{project.techStack.length - 3}
                        </span>
                      )}
                    </div>

                    <p className="text-blue-400 group-hover:text-blue-300 font-semibold text-sm flex items-center gap-1">
                      View Details{" "}
                      <span className="group-hover:translate-x-1 transition">
                        →
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
