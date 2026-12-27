import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050811] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {PROFILE.name} · Built with Next.js, TypeScript &amp;
          Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a href={PROFILE.github.href} target="_blank" rel="noreferrer" className="hover:text-slate-300">
            GitHub
          </a>
          <a href={PROFILE.linkedin.href} target="_blank" rel="noreferrer" className="hover:text-slate-300">
            LinkedIn
          </a>
          <a href={PROFILE.leetcode.href} target="_blank" rel="noreferrer" className="hover:text-slate-300">
            LeetCode
          </a>
        </div>
      </div>
    </footer>
  );
}
