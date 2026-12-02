import type { LucideIcon } from "lucide-react";
import {
  Bot,
  CircleDollarSign,
  Radio,
  Search,
  Settings,
} from "lucide-react";

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  email: string;
  phone: string;
  github: string;
  linkedin?: string;
  profileImage?: string;
  resumeUrl?: string;
  openToRoles: string[];
  strengths: Strength[];
}

export interface Strength {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const profile: Profile = {
  name: "Vince Russel H. Gonato",
  title: "Computer Science Student • Backend • Applied ML • IoT",
  tagline: "Building practical technology for real-world problems",
  bio: "I’m a Computer Science student at Pamantasan ng Lungsod ng Pasig, expected to graduate in 2027. I work across backend development, applied machine learning, and IoT, and I’m interested in junior software roles where I can build practical, reliable systems.",

  // Contact
  email: "vincegonato48@gmail.com",
  phone: "+63 991 698 0114",
  github: "https://github.com/VinceRG",
  linkedin: "https://www.linkedin.com/in/vince-russel-gonato-b7860243b",

  // Assets
  resumeUrl: "/cv",

  // What you're looking for
  openToRoles: [
    "Junior Backend Engineer",
    "ML Engineer (Junior)",
    "IoT Developer",
    "Software Developer",
  ],

  // What I bring to a team
  strengths: [
    {
      title: "Backend Engineering",
      description:
        "Python/Flask systems, database design, API development",
      icon: Settings,
    },
    {
      title: "ML Engineering",
      description:
        "Design and train models for real-world problems, not just Jupyter notebooks",
      icon: Bot,
    },
    {
      title: "Embedded Systems & IoT",
      description:
        "Hardware-software integration, Bluetooth, real-time telemetry",
      icon: Radio,
    },
    {
      title: "Honest Reflection",
      description: "Learn from failures; document what I'd do differently",
      icon: Search,
    },
    {
      title: "Cost-Conscious",
      description:
        "Prefer local solutions (Ollama, IoT) over cloud dependency when appropriate",
      icon: CircleDollarSign,
    },
  ],
};

export const techSkills = {
  languages: [
    "Python",
    "JavaScript",
    "TypeScript",
    "HTML5/CSS3",
    "SQL",
    "C++",
  ],
  frameworks: [
    "Flask",
    "Next.js",
    "React",
    "SQLAlchemy",
    "Arduino",
  ],
  databases: ["MySQL", "PostgreSQL", "SQLite", "CSV-based logging"],
  tools: [
    "Git",
    "GitHub",
    "VS Code",
    "Docker",
    "Vercel",
    "Ollama",
    "WebSockets",
  ],
  specializations: [
    "Full-stack web development",
    "Machine Learning (Random Forest, NLP)",
    "IoT & embedded systems",
    "Real-time systems",
    "Hardware-software integration",
  ],
};

export const education = [
  {
    school: "Pamantasan ng Lungsod ng Pasig (PLP)",
    degree: "Bachelor of Science in Computer Science",
    year: "Expected 2027",
    highlights: "Consistent Dean's/President's Lister (1st–3rd Year)",
  },
  {
    school: "Pasig City Science High School",
    degree: "Graduated with Honors",
    year: "2021",
    highlights: "Junior High & Senior High",
  },
  {
    school: "Bagong Pag-asa Elementary School",
    degree: "Valedictorian",
    year: "2018",
    highlights: "",
  },
];
