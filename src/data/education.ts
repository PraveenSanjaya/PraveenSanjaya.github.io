export interface EducationItem {
  institution: string;
  shortName: string;
  degree: string;
  status: string;
  location: string;
  coursework: string[];
}

export interface ExperienceItem {
  title: string;
  context: string;
  period: string;
  type: "Academic Group" | "Personal Engineering";
  summary: string;
  highlights: string[];
}

export const EDUCATION: EducationItem = {
  institution: "Sri Lanka Institute of Information Technology (SLIIT)",
  shortName: "SLIIT",
  degree: "BSc (Hons) in Computer Science",
  status: "Current Undergraduate",
  location: "Malabe, Sri Lanka",
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Analysis & Design",
    "Database Management Systems",
    "Computer Networks",
    "Distributed Systems",
    "Software Engineering & QA",
    "Parallel Computing",
    "Graphics, Visualization & Intelligent Systems",
  ],
};

export const PROJECT_EXPERIENCE: ExperienceItem[] = [
  {
    title: "Unit Testing & Mocking Lead — Cinnamon Bistro QA Pipeline (SE3112)",
    context: "SLIIT Academic Group Project · 4-member team",
    period: "2026",
    type: "Academic Group",
    summary:
      "Owned Area 3 (Unit Testing & Mocking) for a decoupled automated QA pipeline validating a .NET 10 microservice restaurant platform.",
    highlights: [
      "Authored a standalone xUnit test project (CinnamonBistro.UnitTests.csproj) with 204 unit and parameterized [Theory] tests across Identity, Authorization, Pricing, and Reservation modules.",
      "Used Moq test doubles and deterministic time providers to isolate MySQL repository and Apache Kafka messaging dependencies.",
      "Integrated TRX and Coverlet Cobertura coverage reporting into an 8-job GitHub Actions CI/CD workflow.",
    ],
  },
  {
    title: "Distributed Systems & Enterprise Backend Group Projects",
    context: "SLIIT Academic Group Projects (SE2062 & Enterprise Modules)",
    period: "2025 – 2026",
    type: "Academic Group",
    summary:
      "Collaborated in student engineering teams to build multi-node storage in Go and role-based Spring Boot web platforms.",
    highlights: [
      "Contributed to a Go + React distributed file storage system implementing Raft leader election, primary-backup replication, heartbeat detection, WAL, and SHA-256 verification.",
      "Built REST APIs, Spring Security + JWT authentication, MySQL persistence, and JUnit 5 / Mockito / MockMvc test suites for library and lumberyard management platforms.",
    ],
  },
  {
    title: "Independent Backend, Full-Stack & AI Systems Portfolio",
    context: "Personal Engineering Projects",
    period: "2025 – 2026",
    type: "Personal Engineering",
    summary:
      "Designed and implemented end-to-end applications emphasizing server-side invariants, security safeguards, and automated testing.",
    highlights: [
      "Built FastAPI + PostgreSQL/SQLAlchemy backends with Argon2/HttpOnly sessions, CSRF protection, SSRF-hardened fetchers, Celery + Redis workers, and pgvector semantic search.",
      "Built Next.js 16 + Prisma 7 applications with PHI detection/redaction, audit logging, and 400+ Vitest + Playwright tests.",
    ],
  },
  {
    title: "Gameplay Mechanics & AI Agent Contributor — Facility Breach",
    context: "SLIIT Joint Graphics (SE3032) & Intelligent Systems (SE3062) Project",
    period: "2026 (Active)",
    type: "Academic Group",
    summary:
      "Part 3 Core Developer & proposed Sound Hunter IS Agent contributor in a 4-member Unity 6 3D tactical shooting game project.",
    highlights: [
      "Implemented core gameplay loop, weapon mechanics, ballistics, and damage logic in C#.",
      "Worked alongside Blender asset pipelines, NavMesh facility generation, and sensory AI agent behavior design.",
    ],
  },
];
