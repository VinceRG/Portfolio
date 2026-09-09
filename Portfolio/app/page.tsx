import Link from "next/link";
import Image from "next/image";
import { profile, techSkills, education } from "@/data/profile";
import { projects } from "@/data/projects";

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <main className="min-h-screen">
      {/* HERO SECTION */}
      <section className="px-4 py-20 max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Profile Image */}
          <div className="flex-shrink-0">
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden border-2 border-blue-400/30 hover:border-blue-400/60 transition">
              <div className="w-full h-full bg-gradient-to-br from-blue-400/20 to-slate-700 flex items-center justify-center">
                <span className="text-slate-400">Profile Photo</span>
              </div>
            </div>
          </div>

          {/* Hero Text */}
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              {profile.name}
            </h1>
            <p className="text-xl md:text-2xl text-blue-400 font-semibold mb-4">
              {profile.title}
            </p>
            <p className="text-base md:text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed">
              {profile.bio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition"
              >
                Get in Touch
              </a>
              <Link
                href="/projects"
                className="px-6 py-3 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition border border-slate-600"
              >
                See All Projects
              </Link>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-slate-800 text-slate-300 rounded-lg font-semibold hover:text-blue-400 hover:bg-slate-700 transition border border-slate-700"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS SECTION */}
      <section className="px-4 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
          Featured Work
        </h2>

        {featuredProjects.length > 0 ? (
          <div className="grid gap-8">
            {featuredProjects.map((project, index) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group"
              >
                <div className="bg-slate-800/50 rounded-lg overflow-hidden hover:bg-slate-800 hover:shadow-xl hover:shadow-blue-500/20 transition-all border border-slate-700/50 hover:border-blue-500/50">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                    {/* Project Image */}
                    <div className="relative h-64 md:h-80 rounded-lg overflow-hidden bg-slate-900 order-2 md:order-1">
                      <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                        <span className="text-slate-500">
                          [Project Screenshot]
                        </span>
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="flex flex-col justify-between order-1 md:order-2">
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <p className="text-sm text-blue-400 font-semibold bg-blue-400/10 px-3 py-1 rounded-full">
                            {project.status}
                          </p>
                        </div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 group-hover:text-blue-400 transition">
                          {project.title}
                        </h3>
                        <p className="text-slate-400 mb-4 font-medium">
                          {project.subtitle}
                        </p>
                        <p className="text-slate-300 mb-6 leading-relaxed">
                          {project.solution}
                        </p>
                      </div>

                      {/* Tech Stack */}
                      <div>
                        <p className="text-sm text-slate-400 mb-3 font-medium">
                          Tech Stack
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.techStack.slice(0, 6).map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full border border-slate-600/50 hover:border-blue-500/50 transition"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* View Project Link */}
                      <p className="text-blue-400 group-hover:text-blue-300 font-semibold flex items-center gap-2">
                        View Project{" "}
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
        ) : (
          <p className="text-slate-400">No featured projects yet.</p>
        )}
      </section>

      {/* TECH SKILLS SECTION */}
      <section className="px-4 py-16 bg-slate-800/30 border-y border-slate-700/50 mt-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
            Technical Skills
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Languages */}
            <div>
              <h3 className="text-lg font-bold text-blue-400 mb-4 flex items-center gap-2">
                <span className="text-2xl">💻</span> Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {techSkills.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 bg-slate-700/50 text-slate-300 text-sm rounded-full border border-slate-600/50 hover:border-blue-500/50 transition"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Frameworks */}
            <div>
              <h3 className="text-lg font-bold text-blue-400 mb-4 flex items-center gap-2">
                <span className="text-2xl">🔧</span> Frameworks & Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {techSkills.frameworks.map((framework) => (
                  <span
                    key={framework}
                    className="px-3 py-1 bg-slate-700/50 text-slate-300 text-sm rounded-full border border-slate-600/50 hover:border-blue-500/50 transition"
                  >
                    {framework}
                  </span>
                ))}
              </div>
            </div>

            {/* Databases */}
            <div>
              <h3 className="text-lg font-bold text-blue-400 mb-4 flex items-center gap-2">
                <span className="text-2xl">🗄️</span> Databases
              </h3>
              <div className="flex flex-wrap gap-2">
                {techSkills.databases.map((db) => (
                  <span
                    key={db}
                    className="px-3 py-1 bg-slate-700/50 text-slate-300 text-sm rounded-full border border-slate-600/50 hover:border-blue-500/50 transition"
                  >
                    {db}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div>
              <h3 className="text-lg font-bold text-blue-400 mb-4 flex items-center gap-2">
                <span className="text-2xl">⚡</span> Dev Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {techSkills.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 bg-slate-700/50 text-slate-300 text-sm rounded-full border border-slate-600/50 hover:border-blue-500/50 transition"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STRENGTHS SECTION */}
      <section id="about" className="px-4 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
          What I Bring to a Team
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profile.strengths.map((strength, idx) => (
            <div
              key={idx}
              className="bg-slate-800/30 border border-slate-700/50 p-6 rounded-lg hover:bg-slate-800/50 hover:border-blue-500/50 transition group"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition">
                {strength.icon}
              </div>
              <h3 className="text-lg font-bold text-blue-400 mb-2 group-hover:text-blue-300 transition">
                {strength.title}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {strength.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section className="px-4 py-16 bg-slate-800/30 border-y border-slate-700/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
            Education
          </h2>

          <div className="space-y-6">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="border-l-4 border-blue-500 pl-6 py-2 hover:border-blue-400 transition"
              >
                <h3 className="text-xl font-bold text-white">{edu.school}</h3>
                <p className="text-blue-400 font-semibold">{edu.degree}</p>
                <p className="text-slate-400 text-sm">{edu.year}</p>
                {edu.highlights && (
                  <p className="text-slate-300 mt-2 flex items-center gap-2">
                    <span className="text-blue-400">✓</span> {edu.highlights}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-4 py-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Let's Build Something
        </h2>
        <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
          Open to: {profile.openToRoles.join(" • ")}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="inline-block px-8 py-4 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition text-lg"
          >
            Email Me
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition text-lg border border-slate-600"
          >
            View GitHub
          </a>
        </div>
      </section>
    </main>
  );
}
