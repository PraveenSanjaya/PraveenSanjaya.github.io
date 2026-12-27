import { SKILL_CATEGORIES } from "@/data/skills";

const ACCENT_RING: Record<"blue" | "cyan" | "purple", string> = {
  blue: "border-blue-500/25 hover:border-blue-400/50",
  cyan: "border-cyan-500/25 hover:border-cyan-400/50",
  purple: "border-purple-500/25 hover:border-purple-400/50",
};

const ACCENT_DOT: Record<"blue" | "cyan" | "purple", string> = {
  blue: "bg-blue-400",
  cyan: "bg-cyan-400",
  purple: "bg-purple-400",
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-y border-slate-800/70 bg-[#080d1a] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            02 / Verified Stack
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Technical Skills
          </h2>
          <p className="max-w-2xl text-sm text-slate-400">
            Technologies and engineering practices directly applied across my personal builds and
            SLIIT academic group repositories.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const iconIds = category.items
              .map((i) => i.icon)
              .filter((id): id is string => Boolean(id));

            return (
              <div
                key={category.id}
                className={`glass-card flex flex-col justify-between rounded-2xl p-5 transition ${ACCENT_RING[category.accent]}`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${ACCENT_DOT[category.accent]}`} />
                    <h3 className="text-base font-semibold text-white">{category.title}</h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {category.description}
                  </p>

                  {iconIds.length > 0 && (
                    <div className="mt-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://skillicons.dev/icons?i=${iconIds.join(",")}&perline=8`}
                        alt={`${category.title} technology icons`}
                        className="h-8 w-auto max-w-full"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {category.items.map((item) => (
                    <span
                      key={item.name}
                      className="rounded-md border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 text-xs font-medium text-slate-200"
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
