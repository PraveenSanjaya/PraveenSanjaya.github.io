export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  headline: string;
  subheadline: string;
  location: string;
  careerGoal: string;
  university: string;
  degree: string;
  cvPath: string;
  email: string;
  github: SocialLink;
  linkedin: SocialLink;
  leetcode: SocialLink;
  aboutParagraphs: string[];
  focusAreas: string[];
  currentlyLearning: Array<{
    title: string;
    detail: string;
  }>;
}

export const PROFILE: ProfileData = {
  name: "Praveen Sanjaya Perera",
  initials: "PS",
  headline: "Computer Science Undergraduate | Aspiring Backend Developer",
  subheadline:
    "BSc (Hons) in Computer Science student at SLIIT focused on building reliable backend APIs, relational data models, secure authentication flows, and practical full-stack and AI-assisted software applications.",
  location: "Malabe, Sri Lanka",
  careerGoal:
    "Seeking a Software Engineering or Backend Development internship to contribute to production systems, strengthen engineering fundamentals, and learn from an experienced team.",
  university: "Sri Lanka Institute of Information Technology (SLIIT)",
  degree: "BSc (Hons) in Computer Science",
  cvPath: "/cv/Praveen_Sanjaya_Perera_CV.pdf",
  email: "praveensanjaya006@gmail.com",
  github: {
    label: "GitHub",
    href: "https://github.com/PraveenSanjaya",
    handle: "@PraveenSanjaya",
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/praveen-sanjaya-b4669a2b5/",
    handle: "Praveen Sanjaya Perera",
  },
  leetcode: {
    label: "LeetCode",
    href: "https://leetcode.com/u/praveensanjaya/",
    handle: "@praveensanjaya",
  },
  aboutParagraphs: [
    "I am an undergraduate pursuing a BSc (Hons) in Computer Science at SLIIT (Sri Lanka Institute of Information Technology). My primary career direction is backend engineering, with hands-on work across full-stack web development, software testing, AI workflows, and distributed systems.",
    "Through individual portfolio builds and university team projects, I have worked with FastAPI, Spring Boot, ASP.NET Core Web API, and Node.js/Express to design REST APIs, model relational and document databases, implement JWT/cookie authentication and role-based access control, and write automated unit, integration, and end-to-end tests.",
    "I enjoy digging into how systems behave under real constraints—from server-side validation and PHI/SSRF safeguards to Raft consensus, replication, and CI/CD pipelines—and I am eager to bring a structured, continuous-learning mindset to a Software Engineering or Backend internship.",
  ],
  focusAreas: [
    "Backend Engineering & REST APIs",
    "Relational & NoSQL Database Design",
    "Authentication, RBAC & Application Security",
    "Automated Testing & CI/CD Pipelines",
    "AI Workflows & Distributed Systems",
  ],
  currentlyLearning: [
    {
      title: "Backend Engineering",
      detail: "Refining API design, validation boundaries, caching strategies, and async background jobs.",
    },
    {
      title: "Data Structures & Algorithms",
      detail: "Practicing problem-solving patterns and complexity analysis regularly on LeetCode.",
    },
    {
      title: "Computer Networks",
      detail: "Strengthening understanding of TCP/IP, HTTP internals, DNS, and socket-level reliability.",
    },
    {
      title: "Distributed Systems",
      detail: "Studying consensus, replication, fault tolerance, and consistency trade-offs.",
    },
    {
      title: "Object-Oriented Analysis & Design",
      detail: "Applying SOLID principles, clean layering, and maintainable domain modeling in Java and C#.",
    },
    {
      title: "Software Engineering Interview Prep",
      detail: "Preparing structured system explanations, debugging walkthroughs, and coding fundamentals.",
    },
  ],
};
