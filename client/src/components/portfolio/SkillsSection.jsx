import { Cpu } from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    key: 'programmingLanguages',
    label: 'Programming Languages',
    badgeClass: 'border-blue-500/25 bg-blue-500/10 text-blue-200',
  },
  {
    key: 'frameworks',
    label: 'Frameworks & Libraries',
    badgeClass: 'border-indigo-500/25 bg-indigo-500/10 text-indigo-200',
  },
  {
    key: 'databases',
    label: 'Databases',
    badgeClass: 'border-purple-500/25 bg-purple-500/10 text-purple-200',
  },
  {
    key: 'tools',
    label: 'Tools & Technologies',
    badgeClass: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-200',
  },
  {
    key: 'other',
    label: 'Other Skills',
    badgeClass: 'border-slate-500/25 bg-slate-500/10 text-slate-200',
  },
];

export function hasAnySkills(skills) {
  if (!skills) return false;
  return SKILL_CATEGORIES.some(
    ({ key }) => Array.isArray(skills[key]) && skills[key].length > 0
  );
}

export default function SkillsSection({ skills }) {
  if (!hasAnySkills(skills)) return null;

  const populatedCategories = SKILL_CATEGORIES.filter(
    ({ key }) => Array.isArray(skills[key]) && skills[key].length > 0
  );

  return (
    <section id="skills" className="scroll-mt-20">
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
          <Cpu className="h-4 w-4" />
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-white">Technical Skills</h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {populatedCategories.map(({ key, label, badgeClass }) => (
          <div
            key={key}
            className="rounded-2xl border border-white/[0.08] bg-card p-6 transition-colors hover:border-indigo-500/30"
          >
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
              {label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills[key].map((skill) => (
                <span
                  key={skill}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium ${badgeClass}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
