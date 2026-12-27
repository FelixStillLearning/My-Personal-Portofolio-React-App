export const profile = {
  name: "Felix Angga Resky",
  shortName: "Felix",
  handle: "felixrdev",
  role: "Backend Engineer",
  location: "Bandung, Indonesia",
  availability: "Open to remote Backend Engineering roles & Bandung opportunities",
  email: "felixangga077@gmail.com",
  github: "https://github.com/FelixStillLearning",
  linkedin: "https://www.linkedin.com/in/felix-angga-resky/",
  cvPath: "/felix-angga-resky-cv.pdf",
  portrait: "/images/felix.webp",
  bio: "Informatics student and Backend Engineer building Go, C++17, and Python/FastAPI services backed by PostgreSQL and MySQL. Experienced in REST/gRPC APIs, Docker Compose, AWS ECS Fargate CI/CD pipelines, and open-source Go tooling.",
  facts: [
    { label: "Core Stack", value: "Go, C++17, Python" },
    { label: "Open Source", value: "5 merged PRs, 2 open Go PRs" },
    { label: "Education", value: "Itenas Bandung (GPA 3.75 / 4.00)" },
  ],
};

export const github = profile.github;
export const email = profile.email;

export const projects = [
  {
    id: "panganlink",
    index: "01",
    title: "PanganLink",
    subtitle: "Farmer-to-Buyer Marketplace",
    image: "/images/panganprices.webp",
    screens: [
      {
        src: "/images/panganprices.webp",
        label: "Price Trends",
        alt: "PanganLink commodity price trends dashboard with historical chart and three-month forecast",
        width: 1366,
        height: 900,
        tone: "light",
      },
      {
        src: "/images/panganfarm.webp",
        label: "Farmer View",
        alt: "PanganLink farmer recommendations view showing daily commodity price guidance",
        width: 1366,
        height: 900,
        tone: "light",
      },
      {
        src: "/images/panganlogin.webp",
        label: "Access Portal",
        alt: "PanganLink web application sign-in portal connecting farmers and buyers",
        width: 1440,
        height: 900,
        tone: "light",
      },
    ],
    role: "Backend & CI/CD Engineer",
    date: "2026",
    theme: "dark",
    summary:
      "Farmer-to-buyer marketplace backed by Go Gin order/payment APIs, Midtrans integration, and automated AWS ECS Fargate deployments.",
    coreStack: ["Go (Gin, GORM)", "MySQL", "AWS ECS Fargate", "GitHub Actions"],
    stack: ["Go", "Gin", "GORM", "MySQL", "FastAPI", "React", "AWS ECS Fargate", "GitHub Actions", "Midtrans"],
    flow: ["React & FastAPI", "Go Gin API & Midtrans", "MySQL", "GitHub Actions → ECR → ECS"],
    details: [
      "Built the Go Gin backend handling order management, Midtrans payment flows, security middleware, and structured request logging inside a microservices architecture alongside a React frontend and a FastAPI price-prediction service.",
      "Automated container CI/CD with GitHub Actions so every push builds a production image, publishes to Amazon ECR, and rolls out to AWS ECS Fargate behind an Application Load Balancer with VPC networking and CloudWatch observability.",
    ],
    source: `${profile.github}/be-panganlink-data-handler`,
    sourceLabel: "be-panganlink-data-handler",
  },
  {
    id: "shield",
    index: "02",
    title: "SHIELD",
    subtitle: "IoT Security Ecosystem",
    image: "/images/shield.webp",
    screens: [
      {
        src: "/images/shield.webp",
        label: "System Overview",
        alt: "SHIELD web analytics dashboard, face-recognition account onboarding, and Flutter mobile lock controls",
        width: 1152,
        height: 864,
        tone: "light",
      },
    ],
    role: "Lead Backend & AI Engineer",
    date: "Sep 2025 – Jan 2026",
    theme: "dark",
    summary:
      "IoT security ecosystem separating concurrent ESP32 MQTT telemetry in Go from Flask/OpenCV face-recognition inference.",
    coreStack: ["Go (GORM)", "MQTT", "Flask / OpenCV", "ESP32"],
    stack: ["Go", "GORM", "MQTT", "Python", "Flask", "OpenCV", "ESP32", "MySQL", "Flutter", "React"],
    flow: ["ESP32 Devices", "MQTT Streams", "Go Core Service", "Flask OpenCV & Clients"],
    details: [
      "Designed a microservices boundary separating real-time device orchestration from CPU-heavy biometric processing so image recognition never stalls lock control or sensor telemetry.",
      "Engineered a Go backend consuming concurrent MQTT streams from ESP32 hardware backed by MySQL, paired with a Flask/OpenCV face-recognition service serving both a Flutter mobile client and a React monitoring dashboard.",
    ],
    source: "https://github.com/Kysu-dev/backend_GO_iot",
    sourceLabel: "Kysu-dev/backend_GO_iot",
  },
  {
    id: "health-navigator-pro",
    index: "03",
    title: "Health Navigator Pro",
    subtitle: "Health Screening Expert System",
    image: "/images/health-diagnosis.webp",
    screens: [
      {
        src: "/images/health-diagnosis.webp",
        label: "Symptom Screening",
        alt: "Health Navigator Pro diagnosis interface showing natural-language symptom extraction and weighted screening results",
        width: 1366,
        height: 1140,
        tone: "navy",
      },
      {
        src: "/images/health-map.webp",
        label: "Facility Map",
        alt: "Health Navigator Pro interactive OpenStreetMap and OSRM route map to nearby health facilities",
        width: 1200,
        height: 760,
        tone: "light",
      },
    ],
    role: "Backend Engineer",
    date: "2026",
    theme: "dark",
    summary:
      "FastAPI screening service pairing free-text LLM symptom extraction with deterministic forward chaining and OSRM clinic routing.",
    keyFact: "131 symptoms / 41 diseases / 49 health facilities",
    coreStack: ["FastAPI", "LLM API", "Leaflet", "OSRM"],
    stack: ["FastAPI", "Python", "LLM API", "React", "TypeScript", "Leaflet", "OSRM"],
    flow: ["Free-Text Input", "LLM Extraction", "Forward Chaining (131 / 41)", "OSRM Route (49 Clinics)"],
    highlights: ["131 symptoms", "41 diseases", "49 nearby health facilities"],
    details: [
      "Built FastAPI screening endpoints where a language model extracts structured symptoms from free-text patient complaints before a deterministic forward-chaining rules engine evaluates them against a knowledge base of 131 symptoms and 41 diseases.",
      "Connected screening outputs directly to a Leaflet and OSRM route map indexing 49 nearby health facilities so users can immediately inspect travel distance and directions.",
    ],
  },
  {
    id: "geomorph",
    index: "04",
    title: "GEOMORPH",
    subtitle: "Adaptive AI Learning Platform",
    image: "/images/geomorph.webp",
    screens: [
      {
        src: "/images/geomorph.webp",
        label: "Adaptive Workspace",
        alt: "GEOMORPH learning dashboard with emotion analytics alongside interactive 3D geometry exercises",
        width: 1024,
        height: 768,
        tone: "light",
      },
    ],
    role: "AI Integrator & Backend Engineer",
    date: "Dec 2025 – Jan 2026",
    theme: "light",
    summary:
      "FastAPI backend coordinating ONNX facial-emotion inference and a Mamdani fuzzy-logic engine to adapt 3D geometry difficulty live.",
    coreStack: ["FastAPI", "SQLModel", "ONNX", "Next.js"],
    stack: ["Python", "FastAPI", "SQLModel", "ONNX", "LLM API", "Next.js", "TypeScript"],
    flow: ["ONNX Facial Emotion", "Mamdani Fuzzy Engine", "FastAPI & SQLModel", "Adaptive Next.js UI"],
    details: [
      "Architected a FastAPI and SQLModel backend coordinating low-latency data exchange between the Next.js learning interface, session storage, and external AI services.",
      "Implemented a Mamdani fuzzy-logic controller that fuses student accuracy with facial-emotion predictions from an in-pipeline ONNX model to adjust upcoming problem difficulty in real time.",
    ],
    source: `${profile.github}/Adaptive_Learning_GEOMORPH_NextJS_Project`,
    sourceLabel: "Adaptive_Learning_GEOMORPH_NextJS_Project",
  },
  {
    id: "jejakbalita",
    index: "05",
    title: "JejakBalita",
    subtitle: "Child Growth Monitoring App",
    image: "/images/jbgrafik.webp",
    screens: [
      {
        src: "/images/jbgrafik.webp",
        label: "Buku KIA Chart",
        alt: "JejakBalita weight-for-age growth chart following Indonesia's Buku KIA reference bands",
        width: 1440,
        height: 934,
        tone: "light",
      },
      {
        src: "/images/jbpub.webp",
        label: "Parent Overview",
        alt: "JejakBalita parent summary screen displaying latest weight, height, head and arm measurements",
        width: 1440,
        height: 934,
        tone: "light",
      },
      {
        src: "/images/jbadmin.webp",
        label: "Admin Home",
        alt: "JejakBalita Posyandu administrator dashboard with attendance trends and quick actions",
        width: 1440,
        height: 934,
        tone: "light",
      },
      {
        src: "/images/jbjadwal.webp",
        label: "Schedules",
        alt: "JejakBalita schedule management table for monthly Posyandu Mawar 1 sessions",
        width: 1440,
        height: 934,
        tone: "light",
      },
    ],
    role: "Frontend & Quality Engineer",
    date: "Nov 2026 – Dec 2026",
    theme: "light",
    privateRepoNote: "Private team course project for Posyandu Mawar 1",
    summary:
      "Team course project for Posyandu Mawar 1 (Frontend & Quality Engineer scope): Buku KIA charts, KPSP/MPASI UI, and Admin test/CI gates.",
    keyFact: "55 merged PRs / Frontend & Quality scope / zero backend schema changes",
    coreStack: ["Next.js 16", "React 19", "TypeScript", "Recharts"],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Radix UI", "Recharts", "Drizzle ORM", "PostgreSQL"],
    flow: ["Buku KIA & KPSP/MPASI UI", "Modular View Refactors", "Admin Contract Tests (#43)", "Unified CI Check (#89)"],
    highlights: ["55 merged PRs", "Frontend & Quality scope", "Zero backend schema changes"],
    details: [
      "Shipped 55 merged pull requests in the private Kysu-dev/JejakBalita team repository, building parent and cadre interfaces, Buku KIA reference growth charts with Recharts, KPSP developmental screening, MPASI workflows, and modular view refactors.",
      "Established an Admin unit and contract test suite (#43) along with a unified local and CI verification command (lint, typecheck, test) and regression guards (#89) while keeping backend schemas and API routes untouched.",
    ],
  },
];

export const archiveProjects = [
  {
    id: "hurufin",
    title: "Hurufin",
    subtitle: "Optical Character Recognition Desktop App",
    date: "2025",
    image: "/images/hurufin.webp",
    width: 951,
    height: 1072,
    alt: "Hurufin PyQt5 desktop interface displaying image preprocessing, feature extraction, and recognized text",
    summary:
      "Python PyQt5 desktop application for alphanumeric character recognition combining image preprocessing, 72-dimensional feature extraction, and a RandomForest classifier.",
    stack: ["Python", "PyQt5", "OpenCV", "RandomForest"],
    source: `${profile.github}/HurufinAPP-ProjectPCD`,
  },
  {
    id: "miner",
    title: "MINER",
    subtitle: "Indonesian Document Retrieval Engine",
    date: "2025",
    image: "/images/miner.webp",
    width: 1280,
    height: 768,
    alt: "MINER CustomTkinter desktop screens showing document corpus indexing, search ranking, and batch upload",
    summary:
      "CustomTkinter information retrieval system for Indonesian documents implementing Tala stemming, Vector Space Model scoring, and Dirichlet-smoothed language modeling.",
    stack: ["Python", "CustomTkinter", "Tala Stemmer", "Dirichlet Smoothing"],
    source: `${profile.github}/Miner-DMIR-project`,
  },
];

export const contributions = [
  {
    repo: "P3DROVFX/ii-p3drovfx",
    language: "Linux / Hyprland, QML",
    status: "Merged",
    badge: "5 Merged PRs",
    date: "Dec 2026",
    pulls: [195, 196, 197, 198, 204],
    meta: "350-star Hyprland desktop shell",
    summary:
      "Merged two Linux system bugfixes—re-resolving AMD sysfs GPU paths on re-enable (#196) and following symlinks with stat -L during folder validation (#204)—plus three state and rendering fixes covering interrupted shader transitions (#198) and preset/per-monitor wallpaper overrides (#195, #197).",
  },
  {
    repo: "caddyserver/caddy",
    language: "Go",
    status: "Open",
    badge: "Open PR",
    date: "Dec 2026",
    pulls: [8581],
    meta: "Fixes #5692, 2 files (+103/-2), pending review",
    summary:
      "Open pull request binding explicit 0.0.0.0 and :: TCP/UDP listeners to IPv4/IPv6-specific sockets, verified with unit tests passing go test -race, go vet, and golangci-lint.",
  },
  {
    repo: "bluenviron/mediamtx",
    language: "Go",
    status: "Open",
    badge: "Open PR",
    date: "Dec 2026",
    pulls: [6771],
    meta: "Refs #5482, 9 files (+778/-250), pending review",
    summary:
      "Open pull request adding fragmented MP4 support to alwaysAvailableFile, complete with header/fragment validation and unit tests.",
  },
];

export const experience = [
  {
    role: "Backend Developer Intern",
    organization: "PT Len Innovation Technology",
    date: "Feb 2026 – Jul 2026",
    bullets: [
      "Built gRPC APIs in C++17 integrated with PostgreSQL and improved startup responsiveness of backend services written in Go.",
      "Containerized services with Docker Compose and shipped changes through Pull Request review, Jenkins CI, and SonarQube Quality Gate workflows.",
      "Debugged defects and edge cases, wrote unit tests, and supported the SQA team during client demonstrations.",
    ],
  },
  {
    role: "Laboratory Assistant – Database Programming",
    organization: "Institut Teknologi Nasional Bandung (Itenas)",
    date: "Oct 2025 – Jan 2026",
    photo: {
      src: "/images/lab.webp",
      alt: "Felix Angga Resky with fellow Informatics laboratory assistants at Itenas Bandung",
      caption: "Database Programming Lab, Itenas Bandung",
    },
    bullets: [
      "Mentored 30+ students in designing normalized MySQL schemas and building client-server applications.",
      "Managed local server environments, debugged SQL queries during lab sessions, and graded student projects.",
    ],
  },
  {
    role: "Research Assistant",
    organization: "SSIP Lab (Smart Systems & Information Processing), Itenas",
    date: "Jul 2025 – Present",
    bullets: [
      "Developed working software prototypes supporting computer vision and machine learning research.",
    ],
  },
];

export const education = {
  institution: "Institut Teknologi Nasional Bandung",
  degree: "Bachelor of Informatics",
  period: "2023 – Present",
  gpa: "3.75 / 4.00",
  photo: {
    src: "/images/campus.webp",
    alt: "Institut Teknologi Nasional Bandung campus building",
    caption: "Itenas Campus, Bandung",
  },
};

export const skills = [
  {
    category: "Programming Languages",
    items: ["Go", "C++17", "Python", "TypeScript / JavaScript", "SQL"],
  },
  {
    category: "Backend & APIs",
    items: ["gRPC", "REST", "WebSocket", "MQTT", "Gin", "GORM", "FastAPI", "SQLModel", "Flask"],
  },
  {
    category: "Data & Storage",
    items: ["PostgreSQL", "MySQL"],
  },
  {
    category: "DevOps & Cloud",
    items: ["Docker", "Docker Compose", "AWS (ECR, ECS Fargate, ALB, VPC, CloudWatch)", "GitHub Actions", "Jenkins", "SonarQube", "Git", "Linux"],
  },
  {
    category: "Frontend, IoT & AI Integration",
    items: ["React", "Next.js", "Tailwind CSS", "ESP32", "OpenCV", "ONNX", "LLM APIs"],
  },
];

export const workspacePhoto = {
  src: "/images/desk.webp",
  alt: "Dual-monitor Linux development workstation displaying backend and frontend code",
  caption: "Linux development environment",
};
