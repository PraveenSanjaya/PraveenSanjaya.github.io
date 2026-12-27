import {
  ArrowRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Server,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/70 bg-grid-pattern"
    >
      {/* Ambient radial lighting */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-blue-600/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-purple-600/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-12 md:items-center md:py-24">
        <div className="md:col-span-7 lg:col-span-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            <span>Open to Software Engineering &amp; Backend Internships</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            {PROFILE.name}
          </h1>

          <p className="mt-3 bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-lg font-semibold text-transparent sm:text-xl">
            {PROFILE.headline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.subheadline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Server className="h-4 w-4 text-purple-400" aria-hidden="true" />
              Python · Java · C# · TypeScript · PostgreSQL
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition hover:from-blue-500 hover:to-cyan-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-500/50 hover:bg-slate-800"
            >
              <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              Download CV
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-transparent px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-purple-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4 text-purple-400" aria-hidden="true" />
              Contact Me
            </a>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <a
              href={PROFILE.github.href}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-500/40 hover:text-white"
            >
              <Github className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin.href}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-500/40 hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={PROFILE.leetcode.href}
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode profile"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-amber-500/40 hover:text-white"
            >
              <Code2 className="h-4 w-4 text-amber-400" aria-hidden="true" />
              LeetCode
            </a>
          </div>
        </div>

        {/* Profile Card / Geometric Initials Placeholder */}
        <div className="md:col-span-5 lg:col-span-4">
          <div className="glass-card relative mx-auto max-w-sm rounded-2xl p-6 shadow-2xl shadow-blue-950/30">
            <div className="flex flex-col items-center text-center">
              <div
                className="relative flex h-36 w-36 items-center justify-center rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-blue-600/25 via-slate-900 to-purple-600/25 shadow-inner"
                role="img"
                aria-label="Profile initials placeholder for Praveen Sanjaya Perera"
              >
                <span className="bg-gradient-to-br from-blue-300 via-cyan-200 to-purple-300 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent">
                  {PROFILE.initials}
                </span>
                <span className="absolute -bottom-2.5 rounded-full border border-slate-700 bg-slate-950 px-3 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
                  SLIIT · CS
                </span>
              </div>

              <div className="mt-6 w-full space-y-2.5 rounded-xl border border-slate-800/90 bg-slate-950/70 p-4 text-left font-mono text-xs">
                <div className="flex items-center justify-between text-slate-400">
                  <span>role_target</span>
                  <span className="text-cyan-300">Backend Intern</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>degree</span>
                  <span className="text-slate-200">BSc (Hons) CS</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>focus</span>
                  <span className="text-purple-300">APIs · DBs · AI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
