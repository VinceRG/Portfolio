import Link from "next/link";
import Image from "next/image";
import { profile, techSkills, education } from "@/data/profile";
import { projects } from "@/data/projects";

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);
  const allProjects = projects;

  return (
    <main className="min-h-screen bg-bg-primary">
      {/* HERO SECTION */}
      <section className="px-4 py-20 md:py-32 max-w-6xl mx-auto fade-in-up-section">
        <div className="space-y-8">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-block">
              <p className="text-xs font-display tracking-widest text-text-muted uppercase">
                CS STUDENT & SOFTWARE DEVELOPER
              </p>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display text-text-dark leading-tight">
              Hello, I'm <span className="text-accent-green">{profile.name}</span>
            </h1>

            <p className="text-lg md:text-xl text-text-muted max-w-2xl leading-relaxed">
              I build intelligent, practical software that solves real-world problems. 
              Specializing in backend engineering, machine learning, and IoT systems.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-4 animate-fade-in-delay-1">
            <a
              href="/projects"
              className="px-6 py-3 bg-text-dark text-bg-primary font-semibold hover:bg-accent-green transition-smooth rounded"
            >
              View My Work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="px-6 py-3 border-2 border-text-dark text-text-dark font-semibold hover:bg-text-dark hover:text-bg-primary transition-smooth rounded"
            >
              Get in Touch
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 pt-8 animate-fade-in-delay-2">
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
      <section className="px-4 py-20 max-w-6xl mx-auto fade-in-up-section">
        <div className="mb-16">
          <h2 className="text-xs font-display tracking-widest text-text-muted uppercase mb-4">
            02 — SELECTED WORK
          </h2>
          <h2 className="text-4xl md:text-5xl font-display text-text-dark">
            Featured Projects
          </h2>
        </div>

        {featuredProjects.length > 0 ? (
          <div className="space-y-16">
            {featuredProjects.map((project, index) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group fade-in-up-item"
              >
                <div className="space-y-6 transition-smooth hover:opacity-75">
                  {/* Project Header */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-display tracking-widest text-accent-green uppercase">
                        {project.status}
                      </span>
                      <div className="h-px flex-1 bg-text-muted/20"></div>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-display text-text-dark group-hover:text-accent-green transition-smooth">
                      {project.title}
                    </h3>
                    <p className="text-lg text-text-muted">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Project Description & Image Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {/* Description */}
                    <div>
                      <p className="text-text-dark leading-relaxed mb-6">
                        {project.solution}
                      </p>

                      {/* Tech Stack */}
                      <div className="space-y-3 mb-8">
                        <p className="text-xs font-display tracking-widest text-text-muted uppercase">
                          Tech Stack
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 bg-accent-beige/50 text-text-dark text-xs rounded font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* View Link */}
                      <p className="text-accent-green font-semibold flex items-center gap-2 group-hover:gap-3 transition-smooth">
                        View Project <span>→</span>
                      </p>
                    </div>

                    {/* Project Image */}
                    <div className="relative h-64 md:h-80 rounded-lg overflow-hidden bg-bg-secondary">
                      <div className="w-full h-full bg-gradient-to-br from-accent-beige/20 to-accent-blue/20 flex items-center justify-center group-hover:from-accent-beige/30 group-hover:to-accent-blue/30 transition-smooth">
                        <span className="text-text-muted text-center">
                          [Project Preview]
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="section-divider"></div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-text-muted">No featured projects yet.</p>
        )}
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="px-4 py-20 max-w-6xl mx-auto fade-in-up-section">
        <div className="mb-16">
          <h2 className="text-xs font-display tracking-widest text-text-muted uppercase mb-4">
            03 — ABOUT ME
          </h2>
          <h2 className="text-4xl md:text-5xl font-display text-text-dark">
            Who I Am
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Text */}
          <div className="space-y-6 text-lg text-text-dark leading-relaxed fade-in-up-item">
            <p>
              I'm a 4th-year Computer Science student at Pamantasan ng Lungsod ng Pasig, 
              focused on building practical, real-world software.
            </p>
            <p>
              I enjoy working across full-stack development, machine learning, IoT systems, 
              and system design. I prefer solving actual problems over building for the sake of it.
            </p>
            <p>
              When I'm not coding, I'm learning new tools, reading about system design, 
              or thinking about how technology can solve problems better.
            </p>

            <div className="pt-6">
              <a
                href={profile.resumeUrl || '#'}
                className="inline-block px-6 py-3 bg-text-dark text-bg-primary font-semibold hover:bg-accent-green transition-smooth rounded"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 fade-in-up-item">
            <div className="space-y-2">
              <p className="text-4xl font-display text-accent-green">03+</p>
              <p className="text-sm text-text-muted">Years Learning</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-display text-accent-green">06</p>
              <p className="text-sm text-text-muted">Projects Shipped</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-display text-accent-green">∞</p>
              <p className="text-sm text-text-muted">Still Learning</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION DIVIDER */}
      <div className="section-divider my-20"></div>

      {/* SKILLS SECTION */}
      <section id="skills" className="px-4 py-20 max-w-6xl mx-auto fade-in-up-section">
        <div className="mb-16">
          <h2 className="text-xs font-display tracking-widest text-text-muted uppercase mb-4">
            04 — TECHNOLOGIES
          </h2>
          <h2 className="text-4xl md:text-5xl font-display text-text-dark">
            What I Use
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Development */}
          <div className="space-y-4 fade-in-up-item">
            <h3 className="text-lg font-display text-text-dark">Development</h3>
            <div className="flex flex-wrap gap-2">
              {techSkills.languages.concat(techSkills.frameworks).map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-accent-beige/50 text-text-dark text-sm rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Data & AI */}
          <div className="space-y-4 fade-in-up-item">
            <h3 className="text-lg font-display text-text-dark">Data & AI</h3>
            <div className="flex flex-wrap gap-2">
              {['Random Forest', 'scikit-learn', 'PyTorch', 'Transformers', 'SQL', 'PostgreSQL'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-accent-blue/30 text-text-dark text-sm rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="space-y-4 fade-in-up-item">
            <h3 className="text-lg font-display text-text-dark">Tools</h3>
            <div className="flex flex-wrap gap-2">
              {techSkills.tools.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-accent-beige/30 text-text-dark text-sm rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Hardware & IoT */}
          <div className="space-y-4 fade-in-up-item">
            <h3 className="text-lg font-display text-text-dark">Hardware & IoT</h3>
            <div className="flex flex-wrap gap-2">
              {['Arduino', 'Bluetooth', 'Sensors', 'PWM Control', 'Embedded Systems', 'C++'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-accent-green/20 text-text-dark text-sm rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION DIVIDER */}
      <div className="section-divider my-20"></div>

      {/* EDUCATION SECTION */}
      <section className="px-4 py-20 max-w-6xl mx-auto fade-in-up-section">
        <div className="mb-16">
          <h2 className="text-xs font-display tracking-widest text-text-muted uppercase mb-4">
            05 — EDUCATION
          </h2>
          <h2 className="text-4xl md:text-5xl font-display text-text-dark">
            Background
          </h2>
        </div>

        <div className="space-y-8">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="border-l-2 border-accent-green pl-6 py-2 fade-in-up-item"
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
      <section className="px-4 py-20 max-w-4xl mx-auto text-center fade-in-up-section">
        <h2 className="text-4xl md:text-5xl font-display text-text-dark mb-6">
          Let's Build Something
        </h2>
        <p className="text-lg text-text-muted mb-12 max-w-2xl mx-auto">
          I'm open to opportunities in backend engineering, machine learning, and IoT development.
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
        </div>
      </section>

      <ScrollAnimations />
    </main>
  );
}

// Client component for scroll animations
function ScrollAnimations() {
  return (
    <script dangerouslySetInnerHTML={{
      __html: `
        // Intersection Observer for scroll animations
        const observerOptions = {
          threshold: 0.1,
          rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate-fade-in-up');
              observer.unobserve(entry.target);
            }
          });
        }, observerOptions);

        // Observe all sections and items
        document.querySelectorAll('.fade-in-up-section, .fade-in-up-item').forEach(el => {
          el.classList.add('opacity-0');
          observer.observe(el);
        });
      `
    }} />
  );
}
        <div className="space-y-8">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-block">
              <p className="text-xs font-display tracking-widest text-text-muted uppercase">
                CS STUDENT & SOFTWARE DEVELOPER
              </p>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display text-text-dark leading-tight">
              Hello, I'm <span className="text-accent-green">{profile.name}</span>
            </h1>

            <p className="text-lg md:text-xl text-text-muted max-w-2xl leading-relaxed">
              I build intelligent, practical software that solves real-world problems. 
              Specializing in backend engineering, machine learning, and IoT systems.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-4 animate-fade-in-delay-1">
            <a
              href="/projects"
              className="px-6 py-3 bg-text-dark text-bg-primary font-semibold hover:bg-accent-green transition-smooth rounded"
            >
              View My Work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="px-6 py-3 border-2 border-text-dark text-text-dark font-semibold hover:bg-text-dark hover:text-bg-primary transition-smooth rounded"
            >
              Get in Touch
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 pt-8 animate-fade-in-delay-2">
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
      <section className="px-4 py-20 max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-xs font-display tracking-widest text-text-muted uppercase mb-4">
            02 — SELECTED WORK
          </h2>
          <h2 className="text-4xl md:text-5xl font-display text-text-dark">
            Featured Projects
          </h2>
        </div>

        {featuredProjects.length > 0 ? (
          <div className="space-y-16">
            {featuredProjects.map((project, index) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group block"
              >
                <div className="space-y-6 transition-smooth hover:opacity-75">
                  {/* Project Header */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-display tracking-widest text-accent-green uppercase">
                        {project.status}
                      </span>
                      <div className="h-px flex-1 bg-text-muted/20"></div>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-display text-text-dark group-hover:text-accent-green transition-smooth">
                      {project.title}
                    </h3>
                    <p className="text-lg text-text-muted">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Project Description & Image Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {/* Description */}
                    <div>
                      <p className="text-text-dark leading-relaxed mb-6">
                        {project.solution}
                      </p>

                      {/* Tech Stack */}
                      <div className="space-y-3 mb-8">
                        <p className="text-xs font-display tracking-widest text-text-muted uppercase">
                          Tech Stack
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 bg-accent-beige/50 text-text-dark text-xs rounded font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* View Link */}
                      <p className="text-accent-green font-semibold flex items-center gap-2 group-hover:gap-3 transition-smooth">
                        View Project <span>→</span>
                      </p>
                    </div>

                    {/* Project Image */}
                    <div className="relative h-64 md:h-80 rounded-lg overflow-hidden bg-bg-secondary">
                      <div className="w-full h-full bg-gradient-to-br from-accent-beige/20 to-accent-blue/20 flex items-center justify-center group-hover:from-accent-beige/30 group-hover:to-accent-blue/30 transition-smooth">
                        <span className="text-text-muted text-center">
                          [Project Preview]
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="section-divider"></div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-text-muted">No featured projects yet.</p>
        )}
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="px-4 py-20 max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-xs font-display tracking-widest text-text-muted uppercase mb-4">
            03 — ABOUT ME
          </h2>
          <h2 className="text-4xl md:text-5xl font-display text-text-dark">
            Who I Am
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Text */}
          <div className="space-y-6 text-lg text-text-dark leading-relaxed">
            <p>
              I'm a 4th-year Computer Science student at Pamantasan ng Lungsod ng Pasig, 
              focused on building practical, real-world software.
            </p>
            <p>
              I enjoy working across full-stack development, machine learning, IoT systems, 
              and system design. I prefer solving actual problems over building for the sake of it.
            </p>
            <p>
              When I'm not coding, I'm learning new tools, reading about system design, 
              or thinking about how technology can solve problems better.
            </p>

            <div className="pt-6">
              <a
                href={profile.resumeUrl || '#'}
                className="inline-block px-6 py-3 bg-text-dark text-bg-primary font-semibold hover:bg-accent-green transition-smooth rounded"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8">
            <div className="space-y-2">
              <p className="text-4xl font-display text-accent-green">03+</p>
              <p className="text-sm text-text-muted">Years Learning</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-display text-accent-green">06</p>
              <p className="text-sm text-text-muted">Projects Shipped</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-display text-accent-green">∞</p>
              <p className="text-sm text-text-muted">Still Learning</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION DIVIDER */}
      <div className="section-divider my-20"></div>

      {/* SKILLS SECTION */}
      <section id="skills" className="px-4 py-20 max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-xs font-display tracking-widest text-text-muted uppercase mb-4">
            04 — TECHNOLOGIES
          </h2>
          <h2 className="text-4xl md:text-5xl font-display text-text-dark">
            What I Use
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Development */}
          <div className="space-y-4">
            <h3 className="text-lg font-display text-text-dark">Development</h3>
            <div className="flex flex-wrap gap-2">
              {techSkills.languages.concat(techSkills.frameworks).map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-accent-beige/50 text-text-dark text-sm rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Data & AI */}
          <div className="space-y-4">
            <h3 className="text-lg font-display text-text-dark">Data & AI</h3>
            <div className="flex flex-wrap gap-2">
              {['Random Forest', 'scikit-learn', 'PyTorch', 'Transformers', 'SQL', 'PostgreSQL'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-accent-blue/30 text-text-dark text-sm rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="space-y-4">
            <h3 className="text-lg font-display text-text-dark">Tools</h3>
            <div className="flex flex-wrap gap-2">
              {techSkills.tools.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-accent-beige/30 text-text-dark text-sm rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Hardware & IoT */}
          <div className="space-y-4">
            <h3 className="text-lg font-display text-text-dark">Hardware & IoT</h3>
            <div className="flex flex-wrap gap-2">
              {['Arduino', 'Bluetooth', 'Sensors', 'PWM Control', 'Embedded Systems', 'C++'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-accent-green/20 text-text-dark text-sm rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION DIVIDER */}
      <div className="section-divider my-20"></div>

      {/* EDUCATION SECTION */}
      <section className="px-4 py-20 max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-xs font-display tracking-widest text-text-muted uppercase mb-4">
            05 — EDUCATION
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
      <section className="px-4 py-20 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-display text-text-dark mb-6">
          Let's Build Something
        </h2>
        <p className="text-lg text-text-muted mb-12 max-w-2xl mx-auto">
          I'm open to opportunities in backend engineering, machine learning, and IoT development.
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
        </div>
      </section>
    </main>
  );
}
