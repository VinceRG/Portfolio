import { projects } from "@/data/projects";
import Link from "next/link";
import { notFound } from "next/navigation";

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
  const project = projects.find((p) => p.id === params.slug);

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
  const project = projects.find((p) => p.id === params.slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projects
    .filter((p) => p.id !== project.id)
    .slice(0, 3);

  return (
    <main className="min-h-screen">
      {/* Project Header */}
      <section className="px-4 py-8 bg-slate-800/30 border-b border-slate-700/50">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/projects"
            className="text-blue-400 hover:text-blue-300 transition flex items-center gap-2 mb-6"
          >
            <span>←</span> Back to Projects
          </Link>
        </div>
      </section>

      {/* Project Hero Image */}
      <section className="px-4 py-12 max-w-4xl mx-auto">
        <div className="relative w-full h-96 rounded-lg overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center border border-slate-700/50">
          <span className="text-slate-500 text-lg">[Project Screenshot]</span>
        </div>
      </section>

      {/* Project Content */}
      <section className="px-4 py-12 max-w-4xl mx-auto">
        {/* Title & Status */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <p className="text-sm text-blue-400 font-semibold bg-blue-400/10 px-3 py-1 rounded-full">
              {project.status}
            </p>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            {project.title}
          </h1>
          <p className="text-2xl text-slate-400">{project.subtitle}</p>
        </div>

        {/* Problem + Solution Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-blue-400">❌</span> The Problem
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              {project.problem}
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-green-400">✓</span> My Solution
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-16 pb-16 border-b border-slate-700/50">
          <h2 className="text-2xl font-bold text-white mb-6">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-blue-500/10 text-blue-400 rounded-lg border border-blue-500/30 hover:border-blue-500/60 transition font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-16 pb-16 border-b border-slate-700/50">
          <h2 className="text-2xl font-bold text-white mb-6">Key Features</h2>
          <ul className="space-y-3">
            {project.keyFeatures.map((feature, idx) => (
              <li key={idx} className="text-slate-300 flex gap-3">
                <span className="text-blue-400 flex-shrink-0 mt-1">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* What I Learned */}
        <div className="mb-16 pb-16 border-b border-slate-700/50">
          <h2 className="text-2xl font-bold text-white mb-6">What I Learned</h2>
          <ul className="space-y-3">
            {project.learnings.map((learning, idx) => (
              <li key={idx} className="text-slate-300 flex gap-3">
                <span className="text-amber-400 flex-shrink-0 mt-1">💡</span>
                <span>{learning}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-4 mb-16">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold"
          >
            View on GitHub
          </a>
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition font-semibold border border-slate-600"
            >
              Live Demo
            </a>
          )}
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="px-4 py-16 bg-slate-800/30 border-t border-slate-700/50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-12">
              Related Projects
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((relProject) => (
                <Link
                  key={relProject.id}
                  href={`/projects/${relProject.id}`}
                  className="group"
                >
                  <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg overflow-hidden h-full hover:bg-slate-800 hover:border-blue-500/50 transition-all p-6 flex flex-col">
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition line-clamp-2">
                      {relProject.title}
                    </h3>
                    <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                      {relProject.subtitle}
                    </p>
                    <p className="text-blue-400 font-semibold text-sm mt-auto">
                      View →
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
