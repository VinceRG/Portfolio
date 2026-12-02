import {
  siArduino,
  siCplusplus,
  siCss,
  siDocker,
  siFlask,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMysql,
  siNextdotjs,
  siOllama,
  siPostgresql,
  siPython,
  siReact,
  siSqlalchemy,
  siSqlite,
  siTypescript,
  siVercel,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";

const brandLogos: Record<string, SimpleIcon> = {
  Python: siPython,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  Cpp: siCplusplus,
  Flask: siFlask,
  "Next.js": siNextdotjs,
  React: siReact,
  SQLAlchemy: siSqlalchemy,
  Arduino: siArduino,
  MySQL: siMysql,
  PostgreSQL: siPostgresql,
  SQLite: siSqlite,
  Git: siGit,
  GitHub: siGithub,
  Docker: siDocker,
  Vercel: siVercel,
  Ollama: siOllama,
};

function BrandLogo({ icon }: { icon: SimpleIcon }) {
  return (
    <svg
      className="skill-card-logo"
      viewBox="0 0 24 24"
      fill={`#${icon.hex}`}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}

export default function SkillLogo({ name }: { name: string }) {
  if (name === "HTML5/CSS3") {
    return (
      <span className="skill-card-logo-pair" aria-hidden="true">
        <BrandLogo icon={siHtml5} />
        <BrandLogo icon={siCss} />
      </span>
    );
  }

  const brandLogo = brandLogos[name === "C++" ? "Cpp" : name];
  if (brandLogo) return <BrandLogo icon={brandLogo} />;

  const shapes: Record<string, React.ReactNode> = {
    SQL: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </>
    ),
    "CSV-based logging": (
      <>
        <path d="M6 2h8l5 5v15H6zM14 2v6h6M9 13h7M9 17h7" />
      </>
    ),
    "VS Code": (
      <>
        <path d="m16 3 5 2v14l-5 2-9-7-3 2-2-2 5-4-5-4 2-2 3 2zM11 8v8l5-4z" />
      </>
    ),
    WebSockets: (
      <>
        <path d="M4 8h13l-3-3M20 16H7l3 3" />
        <circle cx="4" cy="8" r="2" />
        <circle cx="20" cy="16" r="2" />
      </>
    ),
    "Full-stack web development": (
      <>
        <path d="m12 2 9 5-9 5-9-5zM3 12l9 5 9-5M3 17l9 5 9-5" />
      </>
    ),
    "Machine Learning (Random Forest, NLP)": (
      <>
        <circle cx="12" cy="5" r="2" />
        <circle cx="5" cy="18" r="2" />
        <circle cx="19" cy="18" r="2" />
        <circle cx="12" cy="13" r="2" />
        <path d="m11 7-5 9m7-9 5 9m-11 2h10m-5-3V7" />
      </>
    ),
    "IoT & embedded systems": (
      <>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4M10 10h4v4h-4z" />
      </>
    ),
    "Real-time systems": (
      <>
        <path d="M3 12h4l3-7 4 14 3-7h4" />
      </>
    ),
    "Hardware-software integration": (
      <>
        <path d="M8 3v5m8-5v5M6 8h12v5a6 6 0 0 1-12 0zm6 11v3m-4 0h8" />
        <path d="M10 13h4" />
      </>
    ),
  };

  return (
    <svg
      className="skill-card-logo skill-card-logo-generic"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name] ?? <path d="M12 2 20 7v10l-8 5-8-5V7zM9 12h6m-3-3v6" />}
    </svg>
  );
}
