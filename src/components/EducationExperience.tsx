import { BookOpen, Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { EDUCATION, PROJECT_EXPERIENCE } from "@/data/education";
import { PROFILE } from "@/data/profile";

export function EducationExperience() {
  return (
    <>
      {/* Education */}
      <section
        id="education"
        className="border-t border-slate-800/70 bg-[#080d1a] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              04 / Academic Background
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Education
            </h2>
          </div>

          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-300">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {EDUCATION.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-cyan-300">
                    {EDUCATION.institution}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">{EDUCATION.location}</p>
                </div>
              </div>

              <span className="self-start rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                {EDUCATION.status}
              </span>
            </div>

            <div className="mt-6 border-t border-slate-800/80 pt-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <BookOpen className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
                Relevant Coursework
              </div>
              <div className="flex flex-wrap gap-2">
                {EDUCATION.coursework.map((subject) => (
                  <span
                    key={subject}
                    className="rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic & Technical Experience */}
      <section
        id="experience"
        className="border-t border-slate-800/70 bg-[#060a14] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              05 / Team &amp; Solo Builds
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Academic &amp; Technical Experience
            </h2>
            <p className="max-w-2xl text-sm text-slate-400">
              Hands-on software engineering, QA automation, and collaborative university project
              experience while preparing for an industry internship.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {PROJECT_EXPERIENCE.map((item) => (
              <div key={item.title} className="glass-card rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-purple-200">
                    <Briefcase className="h-3 w-3" aria-hidden="true" />
                    {item.type}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{item.period}</span>
                </div>

                <h3 className="mt-3 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-0.5 text-xs font-medium text-cyan-300">{item.context}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.summary}</p>

                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-400">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Currently Learning */}
      <section
        id="learning"
        className="border-t border-slate-800/70 bg-[#080d1a] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              06 / Continuous Growth
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Currently Learning
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROFILE.currentlyLearning.map((goal) => (
              <div key={goal.title} className="glass-card rounded-2xl p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Sparkles className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span>{goal.title}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {goal.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
