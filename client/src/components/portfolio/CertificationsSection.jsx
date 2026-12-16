import { Award, BadgeCheck } from 'lucide-react';

export default function CertificationsSection({ certifications, achievements }) {
  const hasCerts = Array.isArray(certifications) && certifications.length > 0;
  const hasAchievements = Array.isArray(achievements) && achievements.length > 0;

  if (!hasCerts && !hasAchievements) return null;

  return (
    <section id="achievements" className="scroll-mt-20">
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
          <Award className="h-4 w-4" />
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          {hasCerts && hasAchievements
            ? 'Certifications & Achievements'
            : hasCerts
              ? 'Certifications'
              : 'Achievements'}
        </h2>
      </div>

      <div
        className={`grid grid-cols-1 gap-6 ${hasCerts && hasAchievements ? 'md:grid-cols-2' : ''}`}
      >
        {hasCerts && (
          <div className="rounded-2xl border border-white/[0.08] bg-card p-6">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-300">
              <BadgeCheck className="h-4 w-4 text-indigo-400" />
              Certifications
            </h3>
            <ul className="space-y-3">
              {certifications.map((cert, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                >
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo-400" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {hasAchievements && (
          <div className="rounded-2xl border border-white/[0.08] bg-card p-6">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-300">
              <Award className="h-4 w-4 text-amber-400" />
              Awards & Achievements
            </h3>
            <ul className="space-y-3">
              {achievements.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                >
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
