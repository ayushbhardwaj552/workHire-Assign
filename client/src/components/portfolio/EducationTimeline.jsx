import { GraduationCap } from 'lucide-react';

export default function EducationTimeline({ education }) {
  if (!Array.isArray(education) || education.length === 0) return null;

  return (
    <section id="education" className="scroll-mt-20">
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-400">
          <GraduationCap className="h-4 w-4" />
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-white">Education</h2>
      </div>

      <div className="relative space-y-5 border-l border-white/10 pl-6 sm:pl-8">
        {education.map((edu, idx) => {
          const dateRange = [edu.startYear, edu.endYear].filter(Boolean).join(' – ');
          return (
            <div
              key={`${edu.institution}-${edu.degree}-${idx}`}
              className="relative rounded-2xl border border-white/[0.08] bg-card p-6 transition-colors hover:border-purple-500/30"
            >
              <span className="absolute -left-[31px] top-7 h-3.5 w-3.5 rounded-full border-2 border-purple-400 bg-void sm:-left-[39px]" />

              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div className="space-y-1">
                  {(edu.degree || edu.field) && (
                    <h3 className="text-lg font-semibold text-white">
                      {edu.degree}
                      {edu.degree && edu.field ? ' in ' : ''}
                      {edu.field}
                    </h3>
                  )}
                  {edu.institution && (
                    <p className="text-sm font-medium text-slate-300">{edu.institution}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {dateRange && (
                    <span className="rounded-lg border border-white/10 bg-surface px-3 py-1 font-mono text-xs text-slate-300">
                      {dateRange}
                    </span>
                  )}
                  {edu.grade && (
                    <span className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
                      {edu.grade}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
