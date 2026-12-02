import Link from "next/link";
import { education, profile, techSkills } from "@/data/profile";

export const metadata = {
  title: "CV | Vince Russel H. Gonato",
  description: "Curriculum vitae and project experience for Vince Russel H. Gonato.",
};

export default function CvPage() {
  const university = education[0];

  return (
    <main className="resume-page">
      <div className="resume-screen-only flex items-center justify-between gap-4 mb-8">
        <Link href="/" className="text-accent-green hover:underline">
          ← Back to portfolio
        </Link>
        <Link
          href="/Vince-Russel-Gonato-CV.txt"
          download
          className="rounded bg-text-dark px-4 py-2 font-semibold text-bg-primary hover:bg-accent-green transition-smooth"
        >
          Download CV
        </Link>
      </div>

      <header className="border-b border-border pb-6">
        <h1 className="font-display text-text-dark">VINCE RUSSEL H. GONATO</h1>
        <p className="mt-2 text-base text-accent-green">Computer Science Student | Python, SQL, Machine Learning &amp; Data Analysis</p>
        <nav aria-label="Contact information" className="mt-4">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-muted">
            <li>Taytay, Rizal, Philippines</li>
            <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            {profile.linkedin && (
              <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            )}
          </ul>
        </nav>
      </header>

      <section className="scroll-reveal resume-section mt-7" aria-labelledby="resume-profile">
        <h2 id="resume-profile" className="text-xl font-display text-text-dark mb-2">Professional Summary</h2>
        <p className="text-text-muted leading-relaxed">
          Fourth-year Computer Science student with hands-on experience in Python, SQL, machine learning,
          data analysis, and web development. Experienced in data preprocessing, feature engineering,
          predictive modeling, system documentation, and building practical backend systems. Skilled in
          debugging, requirements analysis, edge-case testing, and communicating technical solutions.
        </p>
      </section>

      <section className="scroll-reveal resume-section mt-7" aria-labelledby="resume-education">
        <h2 id="resume-education" className="text-xl font-display text-text-dark mb-2">Education</h2>
        <h3 className="font-semibold text-text-dark">{university.school}</h3>
        <p className="text-text-muted">{university.degree}</p>
        <p className="text-sm text-text-muted">Expected Graduation: March 2027</p>
        <ul className="mt-2 list-disc pl-5 text-sm text-text-muted">
          <li>President&apos;s Lister, 2023-2024</li>
          <li>Dean&apos;s Lister, 3rd Year, 1st Semester</li>
        </ul>
      </section>

      <section className="scroll-reveal resume-section mt-7" aria-labelledby="resume-skills">
        <h2 id="resume-skills" className="text-xl font-display text-text-dark mb-3">Technical Skills</h2>
        <div className="space-y-2 text-text-muted">
          <p><strong className="text-text-dark">Programming Languages:</strong> Python, SQL, JavaScript, C++, HTML5, CSS3</p>
          <p><strong className="text-text-dark">Machine Learning &amp; Data:</strong> scikit-learn, Pandas, NumPy, Random Forest, Feature Engineering, Data Preprocessing, Model Evaluation</p>
          <p><strong className="text-text-dark">Back-End &amp; Databases:</strong> Flask, SQLAlchemy, MySQL, REST APIs, Relational Database Design, SQL Query Optimization</p>
          <p><strong className="text-text-dark">Tools &amp; Platforms:</strong> {techSkills.tools.join(", ")}</p>
          <p><strong className="text-text-dark">Additional Skills:</strong> Unit Debugging, Edge-Case Testing, Technical Documentation, Data Analysis</p>
        </div>
      </section>

      <section className="scroll-reveal resume-section mt-7" aria-labelledby="resume-projects">
        <h2 id="resume-projects" className="text-xl font-display text-text-dark mb-3">Project Experience</h2>

        <article className="resume-project mb-5">
          <h3 className="font-semibold text-text-dark">Smart Healthcare Clinic Management System with ML Consultation Forecasting</h3>
          <p className="text-sm text-text-muted">Academic Thesis Project | Partner: Accudetek Health Diagnostics</p>
          <ul className="mt-2 list-disc pl-5 space-y-1 text-text-muted">
            <li>Built a full-stack Flask clinic management application with MySQL and SQLAlchemy.</li>
            <li>Developed a Random Forest model to forecast consultation demand and support resource planning.</li>
            <li>Analyzed historical patient data using scikit-learn, Pandas, and NumPy.</li>
            <li>Created system documentation covering application architecture, database design, features, and ML methodology.</li>
          </ul>
        </article>

        <article className="resume-project mb-5">
          <h3 className="font-semibold text-text-dark">Gabay Emergency Response System</h3>
          <p className="text-sm text-text-muted">Full-Stack Academic Project</p>
          <ul className="mt-2 list-disc pl-5 space-y-1 text-text-muted">
            <li>Developed a Python and Flask emergency reporting platform with MySQL, geolocation mapping, and administrative dashboards.</li>
            <li>Integrated an AI disaster assistance chatbot and real-time incident reporting workflows.</li>
            <li>Implemented secure user management, incident severity tracking, and emergency coordinator tools.</li>
          </ul>
        </article>

        <article className="resume-project">
          <h3 className="font-semibold text-text-dark">DeteK Clinic Analytics Assistant</h3>
          <p className="text-sm text-text-muted">AI-Assisted Academic Project</p>
          <ul className="mt-2 list-disc pl-5 space-y-1 text-text-muted">
            <li>Built an admin-only Gemini-powered assistant for evidence-based clinic operations analysis.</li>
            <li>Configured explicit read-only tools and privacy instructions to prevent patient information disclosure.</li>
          </ul>
        </article>
      </section>
    </main>
  );
}
