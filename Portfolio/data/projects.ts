export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  techStack: string[];
  image: string;
  github: string;
  liveDemo?: string;
  status: "Active" | "Production-ready" | "Completed" | "Actively maintained";
  featured: boolean;
  learnings: string[];
  keyFeatures: string[];
}

export const projects: Project[] = [
  {
    id: "thesis",
    title: "Smart Healthcare Clinic Management",
    subtitle: "Consultation Forecasting System",
    description:
      "ML-powered consultation forecasting for Accudetek Health Diagnostics",
    problem:
      "Accudetek Health Diagnostics struggled to predict consultation demand, leading to poor staff scheduling and equipment allocation.",
    solution:
      "Built a Flask web application with a Random Forest ML model that analyzes historical patient data and forecasts the top 5 consultation types. The system helps clinic management optimize resource planning and staffing decisions.",
    techStack: [
      "Python",
      "Flask",
      "scikit-learn",
      "MySQL",
      "Jinja2",
      "HTML/CSS",
    ],
    image: "/projects/thesis.png",
    github: "https://github.com/VinceRG/THESIS_1",
    status: "Active",
    featured: true,
    learnings: [
      "Integrating demographic features (age, gender) improves prediction accuracy",
      "Real-world healthcare data requires careful handling of missing values and class imbalance",
      "Started with placeholder logic; future versions will use genuine Random Forest predictions",
    ],
    keyFeatures: [
      "Historical consultation data analysis",
      "Random Forest-based forecasting model",
      "Top 5 consultation trend predictions",
      "Resource planning dashboard",
    ],
  },
  {
    id: "gabay",
    title: "Gabay Emergency Response System",
    subtitle: "AI-Powered Disaster Management",
    description:
      "Full-stack emergency response platform with real-time incident reporting and disaster chatbot",
    problem:
      "Pasig City residents needed a centralized way to report emergencies (fires, typhoons) and access real-time disaster guidance.",
    solution:
      "Built Gabay ('guide' in Filipino), a full-stack emergency response platform with real-time incident reporting, geolocation mapping, an AI disaster chatbot, and an admin dashboard for emergency coordinators.",
    techStack: [
      "Python",
      "Flask",
      "MySQL",
      "Hugging Face Transformers",
      "PyTorch",
      "JavaScript",
      "HTML/CSS",
    ],
    image: "/projects/gabay.png",
    github: "https://github.com/VinceRG/Gabay-EmergencyResponseSystem",
    status: "Production-ready",
    featured: true,
    learnings: [
      "Dual-database architecture (auth + operations) improves security and scalability",
      "Domain-specific NLP requires structured knowledge engineering, not just generic models",
      "Emergency systems demand: redundancy, real-time alerting (WebSockets), audit trails, offline-first design",
    ],
    keyFeatures: [
      "Emergency incident reporting (fires, typhoons) with severity levels",
      "Real-time geolocation mapping",
      "AI chatbot trained on disaster-specific knowledge",
      "Secure user management with email-based recovery",
      "Admin dashboard with incident statistics",
    ],
  },
  {
    id: "ollama",
    title: "Local Ollama-Powered Admin Chatbot",
    subtitle: "12-Tool Function-Calling System",
    description:
      "CPU-optimized chatbot using Ollama (qwen2.5:3b) with 12 integrated admin tools",
    problem:
      "Need an internal admin chatbot for routine tasks without paying for cloud API calls.",
    solution:
      "Built a CPU-optimized chatbot using Ollama (qwen2.5:3b) with 12 integrated tools for admin workflows. The system prioritizes reliable function-calling over raw reasoning power.",
    techStack: ["Python", "Ollama", "qwen2.5:3b", "REST API", "JSON"],
    image: "/projects/ollama.png",
    github: "https://github.com/VinceRG",
    status: "Actively maintained",
    featured: true,
    learnings: [
      "Tool-calling reliability is underrated when selecting LLMs; benchmark this explicitly",
      "3B models need explicit, step-by-step instructions; generic prompts fail",
      "CPU-only execution forced adoption of async processing and smart caching",
      "Eliminated API costs at the tradeoff of higher latency (15-30 seconds acceptable)",
    ],
    keyFeatures: [
      "12 integrated admin tools",
      "Local LLM deployment (zero cloud costs)",
      "REST API-based architecture",
      "Reliable tool invocation despite smaller model size",
    ],
  },
  {
    id: "plantmate",
    title: "PlantMate",
    subtitle: "Automated Smart Plant Watering System",
    description:
      "Closed-loop IoT system with real-time telemetry dashboard and autonomous watering",
    problem:
      "Houseplants die from neglect or overwatering; users can't easily assess soil moisture without checking plants physically.",
    solution:
      "Built a closed-loop IoT system combining Arduino firmware, Bluetooth middleware, and a real-time web dashboard. The system autonomously monitors soil moisture and triggers a servo-driven spray mechanism when plants are dry.",
    techStack: [
      "C++",
      "Arduino",
      "Python",
      "WebSockets",
      "Vanilla JS",
      "Bluetooth",
    ],
    image: "/projects/plantmate.png",
    github: "https://github.com/VinceRG/soil",
    status: "Completed",
    featured: false,
    learnings: [
      "Hardware-software co-design requires tuning servo PWM, ADC calibration, and Bluetooth baud rate together",
      "Bluetooth reliability demands defensive coding (smoothing filter on firmware + frontend)",
      "Local file I/O forced tradeoffs between UX (auto-updates) and reliability (file consistency)",
    ],
    keyFeatures: [
      "Real-time moisture telemetry with smoothing filter",
      "Autonomous watering logic with manual override",
      "Over-the-air configuration (adjustable thresholds from UI)",
      "Historical analytics and CSV data export",
    ],
  },
  {
    id: "blender-poster",
    title: "3D Typography & Geometric Poster",
    subtitle: "Cybernetic Professional Design",
    description:
      "Professional 3D poster with glassmorphism effects and cinematic lighting rendered in Blender",
    problem:
      "4th-year BSCS capstone project requiring a high-impact visual communicating 'building the future' through technical design.",
    solution:
      "Created extruded, beveled typography with glassmorphism effects, metallic PBR materials, and cinematic 3-point lighting rendered in Blender's Cycles engine.",
    techStack: ["Blender 3.0+", "Cycles", "PBR Materials", "3D Modeling"],
    image: "/projects/blender-poster.png",
    github: "#",
    status: "Completed",
    featured: false,
    learnings: [
      "Lighting accounts for ~80% of render quality; precision here pays off enormously",
      "Typography in 3D requires careful beveling, scale, and tracking calibration",
      "Always start with a white-box render pass to separate lighting from materials",
    ],
    keyFeatures: [
      "3D text modeling with beveling and extrusion",
      "Glassmorphism and metallic PBR materials",
      "Professional 3-point lighting setup",
      "Depth-of-field and cinematic composition",
    ],
  },
];
