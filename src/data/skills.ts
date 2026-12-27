export interface SkillItem {
  name: string;
  /** Optional simple-icon / skillicons identifier or badge label */
  icon?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  accent: "blue" | "cyan" | "purple";
  items: SkillItem[];
}

/**
 * Only technologies verified across Praveen Sanjaya Perera's GitHub & SLIIT repositories.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core languages used across backend APIs, web frontends, distributed nodes, and gameplay scripts.",
    accent: "blue",
    items: [
      { name: "Python", icon: "py" },
      { name: "Java", icon: "java" },
      { name: "C#", icon: "cs" },
      { name: "TypeScript", icon: "ts" },
      { name: "JavaScript", icon: "js" },
      { name: "Go", icon: "go" },
      { name: "SQL" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Responsive SPA and App Router interfaces built with strict typing and accessible UI patterns.",
    accent: "cyan",
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "HTML5", icon: "html" },
      { name: "CSS3", icon: "css" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Vite", icon: "vite" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Server-side applications, REST services, state machines, and layered domain logic.",
    accent: "purple",
    items: [
      { name: "FastAPI", icon: "fastapi" },
      { name: "Spring Boot", icon: "spring" },
      { name: "ASP.NET Core Web API", icon: "dotnet" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
      { name: "ADO.NET" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Relational schemas, document collections, in-memory queues, and vector-enabled storage.",
    accent: "blue",
    items: [
      { name: "PostgreSQL", icon: "postgres" },
      { name: "MySQL", icon: "mysql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "SQLite", icon: "sqlite" },
      { name: "Redis", icon: "redis" },
      { name: "TiDB Cloud" },
    ],
  },
  {
    id: "apis",
    title: "APIs & Integrations",
    description: "Authentication protocols, payment signature verification, and external calendar/translation APIs.",
    accent: "cyan",
    items: [
      { name: "REST APIs" },
      { name: "JWT" },
      { name: "OAuth 2.0" },
      { name: "Google Calendar API" },
      { name: "Google Cloud Translation API" },
      { name: "PayHere Payment Gateway" },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    description: "ORMs, security middleware, data fetching, validation, and dashboard charting libraries.",
    accent: "purple",
    items: [
      { name: "Spring Security" },
      { name: "Spring Data JPA" },
      { name: "Hibernate", icon: "hibernate" },
      { name: "SQLAlchemy" },
      { name: "Alembic" },
      { name: "Prisma", icon: "prisma" },
      { name: "Auth.js v5" },
      { name: "Celery" },
      { name: "TanStack Query" },
      { name: "Recharts" },
      { name: "Chart.js" },
      { name: "Zod" },
    ],
  },
  {
    id: "testing",
    title: "Testing & Quality Assurance",
    description: "Unit, mocked integration, E2E browser, API collection, and performance/load testing suites.",
    accent: "blue",
    items: [
      { name: "pytest" },
      { name: "JUnit 5" },
      { name: "Mockito" },
      { name: "MockMvc" },
      { name: "xUnit & Moq" },
      { name: "Vitest", icon: "vitest" },
      { name: "Jest", icon: "jest" },
      { name: "Playwright" },
      { name: "Selenium", icon: "selenium" },
      { name: "k6" },
      { name: "Locust" },
      { name: "Newman & Postman", icon: "postman" },
    ],
  },
  {
    id: "devops",
    title: "DevOps & CI/CD",
    description: "Containerized local stacks, reverse proxies, and automated GitHub Actions quality pipelines.",
    accent: "cyan",
    items: [
      { name: "Docker", icon: "docker" },
      { name: "Docker Compose" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Nginx", icon: "nginx" },
      { name: "Azure Bicep (IaC)" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud Platforms",
    description: "Cloud hosting configurations and prepared infrastructure templates across projects.",
    accent: "purple",
    items: [
      { name: "Microsoft Azure (Bicep IaC)", icon: "azure" },
      { name: "Azure Container Apps (Prepared)" },
      { name: "Render (Configured)" },
      { name: "Netlify (Configured)", icon: "netlify" },
      { name: "GitHub Pages" },
    ],
  },
  {
    id: "tools",
    title: "Version Control & Development Tools",
    description: "Daily version control, build tooling, API testing, and IDE workflows.",
    accent: "blue",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "VS Code", icon: "vscode" },
      { name: "Visual Studio", icon: "visualstudio" },
      { name: "IntelliJ IDEA", icon: "idea" },
      { name: "Maven", icon: "maven" },
      { name: "Postman", icon: "postman" },
    ],
  },
  {
    id: "architecture",
    title: "Distributed Systems & Architecture",
    description: "Concurrency, consensus, replication, event-driven decoupling, and security boundaries.",
    accent: "cyan",
    items: [
      { name: "Microservices" },
      { name: "Event-Driven Architecture" },
      { name: "Apache Kafka", icon: "kafka" },
      { name: "Raft Consensus" },
      { name: "Primary-Backup Replication" },
      { name: "Write-Ahead Logging (WAL)" },
      { name: "SHA-256 Data Integrity" },
      { name: "RBAC & CSRF / SSRF Guards" },
    ],
  },
  {
    id: "ai",
    title: "AI, ML & Data Technologies",
    description: "LLM provider abstractions, semantic vector retrieval, multi-agent flows, and local computer vision.",
    accent: "purple",
    items: [
      { name: "LLM Workflows (Anthropic / OpenAI SDKs)" },
      { name: "RAG" },
      { name: "pgvector" },
      { name: "Multi-Agent Workflows" },
      { name: "MediaPipe (Browser Vision)" },
      { name: "OpenTelemetry" },
    ],
  },
];
