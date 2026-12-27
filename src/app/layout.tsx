import type { Metadata } from "next";
import "./globals.css";
import { PROFILE } from "@/data/profile";

const SITE_URL = "https://praveensanjaya.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${PROFILE.name} | Computer Science Undergraduate & Aspiring Backend Developer`,
  description:
    "Portfolio of Praveen Sanjaya Perera — BSc (Hons) Computer Science undergraduate at SLIIT building reliable backend systems, REST APIs, distributed storage, and AI-assisted full-stack applications.",
  keywords: [
    "Praveen Sanjaya Perera",
    "SLIIT Computer Science",
    "Backend Developer Intern",
    "Full-Stack Developer Portfolio",
    "FastAPI",
    "Spring Boot",
    "ASP.NET Core",
    "Next.js",
    "PostgreSQL",
    "Distributed Systems",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.github.href }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: `${PROFILE.name} | Computer Science Undergraduate & Aspiring Backend Developer`,
    description:
      "Backend-focused Computer Science undergraduate at SLIIT showcasing REST APIs, database architectures, QA automation, distributed systems, and full-stack AI applications.",
    siteName: `${PROFILE.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} | Aspiring Backend Developer`,
    description:
      "BSc (Hons) Computer Science undergraduate at SLIIT — Python, Java, C#, TypeScript, PostgreSQL, Docker, and Distributed Systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#060a14] text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-100">
        {children}
      </body>
    </html>
  );
}
