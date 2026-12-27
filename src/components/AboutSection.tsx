import { CheckCircle2, Compass } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mb-10 flex flex-col gap-2">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
          01 / Background
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          About Me
        </h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="glass-card space-y-4 rounded-2xl p-6 sm:p-8 lg:col-span-7">
          {PROFILE.aboutParagraphs.map((para, idx) => (
            <p key={idx} className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {para}
            </p>
          ))}
        </div>

        <div className="glass-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
              <Compass className="h-4 w-4 text-purple-400" aria-hidden="true" />
              Engineering Focus Areas
            </div>
            <ul className="space-y-3">
              {PROFILE.focusAreas.map((area) => (
                <li key={area} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-300">
              Internship Objective
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {PROFILE.careerGoal}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
