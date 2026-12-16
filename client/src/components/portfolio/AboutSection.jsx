import { Briefcase, Code2, GraduationCap, MapPin, User } from 'lucide-react';

export default function AboutSection({ profile }) {
  const about = profile?.about;
  if (!about) return null;

  const latestRole = profile.experience?.[0];
  const latestEdu = profile.education?.[0];
  const totalSkills =
    (profile.skills?.programmingLanguages?.length || 0) +
    (profile.skills?.frameworks?.length || 0) +
    (profile.skills?.databases?.length || 0) +
    (profile.skills?.tools?.length || 0) +
    (profile.skills?.other?.length || 0);

  const facts = [
    latestRole && {
      icon: Briefcase,
      label: 'Latest Role',
      value: [latestRole.position, latestRole.company].filter(Boolean).join(' @ '),
    },
    latestEdu && {
      icon: GraduationCap,
      label: 'Education',
      value: [latestEdu.degree, latestEdu.institution].filter(Boolean).join(' • '),
    },
    profile.location && {
      icon: MapPin,
      label: 'Location',
      value: profile.location,
    },
    totalSkills > 0 && {
      icon: Code2,
      label: 'Core Stack',
      value: `${totalSkills} verified technical skills`,
    },
  ].filter((item) => item && item.value);

  return (
    <section id="about" className="scroll-mt-20">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
          <User className="h-4 w-4" />
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-white">About Me</h2>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div
          className={`rounded-2xl border border-white/[0.08] bg-card p-6 sm:p-8 ${
            facts.length > 0 ? 'lg:col-span-2' : 'lg:col-span-3'
          }`}
        >
          <p className="text-base leading-relaxed text-slate-300">{about}</p>
        </div>

        {facts.length > 0 && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {facts.map((fact) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.label}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-card px-4 py-3.5"
                >
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      {fact.label}
                    </p>
                    <p className="truncate text-xs font-semibold text-slate-200">{fact.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
