import { Briefcase } from 'lucide-react';

export default function ExperienceTimeline({ experience }) {
  if (!Array.isArray(experience) || experience.length === 0) return null;

  return (
    <section id="experience" className="scroll-mt-20">
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
          <Briefcase className="h-4 w-4" />
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-white">Work Experience</h2>
      </div>

      <div className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-8">
        {experience.map((item, idx) => (
          <div
            key={`${item.company}-${item.position}-${idx}`}
            className="relative rounded-2xl border border-white/[0.08] bg-card p-6 transition-colors hover:border-indigo-500/30"
          >
            <span className="absolute -left-[31px] top-7 h-3.5 w-3.5 rounded-full border-2 border-indigo-400 bg-void sm:-left-[39px]" />

            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
              <div>
                {item.position && (
                  <h3 className="text-lg font-semibold text-white">{item.position}</h3>
                )}
                {item.company && (
                  <p className="text-sm font-medium text-indigo-300">{item.company}</p>
                )}
              </div>

              {item.duration && (
                <span className="inline-flex w-fit rounded-lg border border-white/10 bg-surface px-3 py-1 font-mono text-xs text-slate-300">
                  {item.duration}
                </span>
              )}
            </div>

            {Array.isArray(item.description) && item.description.length > 0 && (
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                {item.description.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo-400/80" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
