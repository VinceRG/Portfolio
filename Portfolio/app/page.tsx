'use client';

import Link from "next/link";
import Image from "next/image";
import SkillLogo from "@/components/SkillLogo";
import { profile, techSkills, education } from "@/data/profile";
import { projects } from "@/data/projects";

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);
  const skillGroups = [
    { title: "Languages", skills: techSkills.languages },
    { title: "Frameworks & Platforms", skills: techSkills.frameworks },
    { title: "Databases", skills: techSkills.databases },
    { title: "Tools", skills: techSkills.tools },
    { title: "Specializations", skills: techSkills.specializations },
  ];

  return (
    <main className="portfolio-frame mx-auto min-h-screen max-w-6xl bg-bg-primary">
      {/* HERO SECTION */}
      <section id="home" data-nav-section className="scroll-mt-20 px-4 py-28 md:py-44">
        <div className="space-y-8">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-block">
              <p className="page-enter text-xs font-medium tracking-[0.16em] text-text-muted uppercase">
                {profile.title}
              </p>
            </div>
            
            <h1 className="page-enter page-enter-delay-1 max-w-5xl text-6xl md:text-[7.5rem] font-display text-text-dark leading-[0.95] tracking-[-0.07em]">
              Hello, I&apos;m {profile.name}.
            </h1>

            <p className="page-enter page-enter-delay-2 max-w-4xl text-2xl font-medium leading-snug text-text-muted md:text-4xl">
              {profile.tagline}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="page-enter page-enter-delay-3 flex flex-wrap gap-3 pt-4">
            <Link
              href="/projects"
              className="px-6 py-3 bg-text-dark text-bg-primary font-semibold hover:bg-accent-blue transition-smooth"
            >
              View My Work
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="px-6 py-3 border border-text-dark text-text-dark font-semibold hover:bg-text-dark hover:text-bg-primary transition-smooth"
            >
              Get in Touch
            </a>
          </div>

          {/* Social Links */}
          <div className="page-enter page-enter-delay-4 flex gap-6 pt-5 text-sm">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent-green transition-smooth"
            >
              GitHub
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="text-text-muted hover:text-accent-green transition-smooth"
            >
              Email
            </a>
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent-green transition-smooth"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </section>

      {/* SECTION DIVIDER */}
      <div className="section-divider my-20"></div>

      {/* FEATURED PROJECTS SECTION */}
      <section id="projects" data-nav-section className="scroll-mt-20 scroll-reveal px-4 py-20">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
          <h2 className="text-xs font-medium tracking-[0.16em] text-text-muted uppercase mb-4">
            01 — Selected work
          </h2>
          <h2 className="text-4xl md:text-5xl font-display text-text-dark">
            Featured Projects
          </h2>
          </div>
          <Link href="/projects" className="border border-text-dark px-5 py-3 text-sm font-medium transition-smooth hover:bg-text-dark hover:text-bg-primary">
            See all projects <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {featuredProjects.length > 0 ? (
          <div className="space-y-10">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group scroll-reveal"
              >
                <div className="grid grid-cols-1 gap-8 border-t border-border py-8 transition-smooth hover:bg-bg-secondary/40 md:grid-cols-2 md:gap-10">
                  <div className="flex flex-col items-start">
                    <p className="mb-4 text-xs font-medium tracking-[0.14em] text-text-muted uppercase">
                      {project.status}
                    </p>
                    <h3 className="mb-2 text-3xl md:text-4xl font-display text-text-dark group-hover:underline transition-smooth">
                      {project.title}
                    </h3>
                    <p className="mb-6 text-lg text-text-muted">{project.subtitle}</p>
                    <p className="mb-6 leading-relaxed text-text-dark">{project.solution}</p>

                    <div className="mb-7 space-y-3">
                      <p className="text-xs font-medium tracking-[0.14em] text-text-muted uppercase">
                        Tech Stack
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.slice(0, 5).map((tech) => (
                          <span key={tech} className="border border-border px-3 py-1 text-xs font-medium text-text-dark">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="mt-auto flex items-center gap-2 font-semibold text-text-dark transition-smooth group-hover:gap-3">
                      View Project <span aria-hidden="true">→</span>
                    </p>
                  </div>

                  <div className="relative min-h-64 overflow-hidden border border-border bg-bg-primary md:min-h-80">
                    {project.image ? (
                      <Image
                        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${project.image}`}
                        alt={`${project.title} project preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-end bg-bg-secondary p-8">
                        <p className="mb-2 text-xs uppercase tracking-widest text-text-muted">
                          Project overview
                        </p>
                        <p className="text-2xl font-display text-text-dark">
                          {project.title}
                        </p>
                        <p className="mt-2 text-sm text-text-muted">
                          {project.techStack.slice(0, 3).join(' · ')}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-text-muted">No featured projects yet.</p>
        )}
      </section>

      {/* ABOUT SECTION */}
      <section id="about" data-nav-section className="scroll-mt-20 scroll-reveal px-4 py-20">
        <div className="mb-16">
          <h2 className="text-xs font-medium tracking-[0.16em] text-text-muted uppercase mb-4">
            02 — About me
          </h2>
          <h2 className="text-4xl md:text-5xl font-display text-text-dark">
            Who I Am
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Text */}
          <div className="space-y-6 text-lg text-text-dark leading-relaxed">
            <p>{profile.bio}</p>
            <p className="font-semibold">{profile.title}</p>

            <div className="pt-6">
              <Link
                href={profile.resumeUrl ?? "/cv"}
                className="inline-block px-6 py-3 bg-text-dark text-bg-primary font-semibold hover:bg-accent-green transition-smooth rounded"
              >
                View CV
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-2">
              <p className="text-4xl font-display text-text-dark">2027</p>
              <p className="text-sm text-text-muted">Expected Graduation</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-display text-text-dark">PLP</p>
              <p className="text-sm text-text-muted">Computer Science</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION DIVIDER */}
      <div className="section-divider my-20"></div>

      {/* SKILLS SECTION */}
      <section id="skills" data-nav-section className="scroll-mt-20 scroll-reveal px-4 py-20">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-display text-text-dark">
            My Skills
          </h2>
        </div>

        <div className="skill-tree" role="region" aria-label="Technical skills grouped by category">
          <div className="skill-tree-root">Technical skills</div>
          <div className="skill-tree-branches">
            {skillGroups.map((group) => (
              <section
                key={group.title}
                className="skill-tree-category"
                aria-labelledby={`skill-group-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              >
                <h3
                  id={`skill-group-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="skill-tree-category-title"
                >
                  {group.title}
                </h3>
                <ul className="skill-tree-nodes">
                  {group.skills.map((tech) => (
                    <li key={tech}>
                      <div className="skill-tree-node">
                        <SkillLogo name={tech} />
                        <span className="skill-tree-node-name">{tech}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION DIVIDER */}
      <div className="section-divider my-20"></div>

      {/* EDUCATION SECTION */}
      <section id="education" data-nav-section className="scroll-mt-20 scroll-reveal px-4 py-20">
        <div className="mb-16">
          <h2 className="text-xs font-medium tracking-[0.16em] text-text-muted uppercase mb-4">
            04 — Education
          </h2>
          <h2 className="text-4xl md:text-5xl font-display text-text-dark">
            Background
          </h2>
        </div>

        <div className="space-y-8">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="border-l-2 border-accent-green pl-6 py-2"
            >
              <h3 className="text-xl font-display text-text-dark">{edu.school}</h3>
              <p className="text-accent-green font-semibold">{edu.degree}</p>
              <p className="text-text-muted text-sm">{edu.year}</p>
              {edu.highlights && (
                <p className="text-text-dark mt-2 flex items-center gap-2">
                  <span className="text-accent-green">✓</span> {edu.highlights}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION DIVIDER */}
      <div className="section-divider my-20"></div>

      {/* CTA SECTION */}
      <section id="contact" data-nav-section className="scroll-mt-20 scroll-reveal px-4 py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-display text-text-dark mb-6">
          Let's Build Something
        </h2>
        <p className="text-lg text-text-muted mb-12 max-w-2xl mx-auto">
          I’m open to opportunities in {profile.openToRoles.join(", ")}.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="px-8 py-4 bg-text-dark text-bg-primary font-semibold hover:bg-accent-green transition-smooth rounded text-lg"
          >
            Email Me
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border-2 border-text-dark text-text-dark font-semibold hover:bg-text-dark hover:text-bg-primary transition-smooth rounded text-lg"
          >
            View GitHub
          </a>
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-text-dark text-text-dark font-semibold hover:bg-text-dark hover:text-bg-primary transition-smooth rounded text-lg"
            >
              LinkedIn
            </a>
          )}
        </div>
      </section>
    </main>
  );
}
