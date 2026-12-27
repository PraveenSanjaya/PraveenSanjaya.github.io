"use client";

import { FormEvent, useState } from "react";
import { Check, Code2, Copy, Download, Github, Linkedin, Mail, Send } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("Software Engineering Internship Inquiry");
  const [message, setMessage] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  }

  function handleComposeMailto(e: FormEvent) {
    e.preventDefault();
    const fullSubject = encodeURIComponent(subject.trim() || "Internship Inquiry");
    const bodyText = `${senderName ? `From: ${senderName}\n\n` : ""}${message.trim()}`;
    const fullBody = encodeURIComponent(bodyText);
    window.location.href = `mailto:${PROFILE.email}?subject=${fullSubject}&body=${fullBody}`;
  }

  return (
    <section
      id="contact"
      className="border-t border-slate-800/70 bg-[#060a14] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            07 / Get in Touch
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Contact
          </h2>
          <p className="max-w-2xl text-sm text-slate-400">
            Actively seeking a Software Engineering or Backend Development internship. Feel free to
            reach out via email, LinkedIn, or GitHub.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="glass-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-6">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white">Direct Links</h3>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 text-sm font-medium text-slate-200 transition hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span className="break-all">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-500/40 hover:text-white"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.github.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-500/40 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  GitHub ({PROFILE.github.handle})
                </span>
                <span className="font-mono text-xs text-slate-400">github.com</span>
              </a>

              <a
                href={PROFILE.linkedin.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-blue-500/40 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  LinkedIn ({PROFILE.linkedin.handle})
                </span>
                <span className="font-mono text-xs text-slate-400">linkedin.com</span>
              </a>

              <a
                href={PROFILE.leetcode.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-amber-500/40 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <Code2 className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  LeetCode ({PROFILE.leetcode.handle})
                </span>
                <span className="font-mono text-xs text-slate-400">leetcode.com</span>
              </a>
            </div>

            <div className="mt-6">
              <a
                href={PROFILE.cvPath}
                download
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:from-blue-500 hover:to-cyan-500"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV (PDF)
              </a>
            </div>
          </div>

          <form
            onSubmit={handleComposeMailto}
            className="glass-card space-y-4 rounded-2xl p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <h3 className="text-lg font-bold text-white">Send a Message</h3>
              <p className="mt-1 text-xs text-slate-400">
                Opens your default email client pre-filled to {PROFILE.email}.
              </p>
            </div>

            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Recruiter / Engineering Lead"
                className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-slate-300">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi Praveen, we'd like to discuss a backend/full-stack internship opportunity..."
                className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Open in Email Client
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
