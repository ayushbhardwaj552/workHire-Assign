import { ArrowRight, CheckCircle2, Code2, FileText, Globe, Sparkles } from 'lucide-react';

export default function ResumeTransformPreview() {
  return (
    <div className="relative mx-auto w-full max-w-2xl">
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600/15 via-indigo-500/10 to-purple-600/15 blur-2xl" />

      <div className="relative rounded-2xl border border-white/10 bg-surface/90 p-4 shadow-2xl backdrop-blur-xl sm:p-6">
        {/* Window Top Bar */}
        <div className="mb-5 flex items-center justify-between border-b border-white/[0.07] pb-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-2 font-mono text-xs text-slate-400">
              resume2portfolio.pipeline
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
            <CheckCircle2 className="h-3 w-3" />
            JSON Validated
          </span>
        </div>

        {/* Transformation Grid */}
        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_auto_1.35fr]">
          {/* Source PDF Card */}
          <div className="rounded-xl border border-white/[0.08] bg-card p-4">
            <div className="mb-3 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-100">alex_rivera_cv.pdf</p>
                <p className="text-[11px] text-slate-400">PDF • 412 KB</p>
              </div>
            </div>

            <div className="space-y-2 border-t border-white/[0.06] pt-3">
              <div className="h-2 w-3/4 rounded bg-slate-700/80" />
              <div className="h-1.5 w-full rounded bg-slate-800" />
              <div className="h-1.5 w-5/6 rounded bg-slate-800" />
              <div className="pt-1">
                <div className="mb-1 h-1.5 w-1/3 rounded bg-indigo-500/40" />
                <div className="h-1.5 w-full rounded bg-slate-800" />
                <div className="mt-1 h-1.5 w-4/5 rounded bg-slate-800" />
              </div>
              <div className="pt-1">
                <div className="mb-1 h-1.5 w-2/5 rounded bg-indigo-500/40" />
                <div className="flex gap-1.5">
                  <div className="h-3 w-10 rounded bg-slate-800" />
                  <div className="h-3 w-12 rounded bg-slate-800" />
                  <div className="h-3 w-9 rounded bg-slate-800" />
                </div>
              </div>
            </div>
          </div>

          {/* Center Connector */}
          <div className="flex flex-row items-center justify-center gap-2 sm:flex-col">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-indigo-500/40 bg-indigo-500/15 text-indigo-300 shadow-glow">
              <Sparkles className="h-4 w-4" />
            </div>
            <ArrowRight className="h-4 w-4 rotate-90 text-indigo-400 sm:rotate-0" />
          </div>

          {/* Target Generated Portfolio Card */}
          <div className="rounded-xl border border-indigo-500/25 bg-gradient-to-b from-card to-void p-4 shadow-lg">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-[11px] font-bold text-white">
                  AR
                </span>
                <div>
                  <p className="text-xs font-bold text-white">Alex Rivera</p>
                  <p className="text-[10px] text-indigo-300">Senior Full Stack Engineer</p>
                </div>
              </div>
              <Globe className="h-3.5 w-3.5 text-slate-400" />
            </div>

            {/* Mini Skills */}
            <div className="mb-3 flex flex-wrap gap-1">
              {['React', 'Node.js', 'PostgreSQL', 'Docker'].map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-1.5 py-0.5 font-mono text-[10px] text-indigo-200"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Mini Experience & Project */}
            <div className="space-y-2">
              <div className="rounded-lg border border-white/[0.06] bg-surface/80 p-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-slate-200">
                    CloudScale Labs
                  </span>
                  <span className="text-[9px] text-slate-400">2023 – Present</span>
                </div>
                <p className="mt-0.5 text-[10px] text-slate-400">
                  Architected distributed APIs handling 12k req/s.
                </p>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-surface/80 px-2.5 py-1.5">
                <div className="flex items-center gap-1.5">
                  <Code2 className="h-3 w-3 text-purple-400" />
                  <span className="text-[10px] font-medium text-slate-200">
                    DevMetrics Dashboard
                  </span>
                </div>
                <span className="text-[9px] text-blue-400">Live ↗</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
