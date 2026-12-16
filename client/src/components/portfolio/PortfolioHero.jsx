import { ArrowDownRight, Github, Globe, Linkedin, Mail, MapPin } from 'lucide-react';

export default function PortfolioHero({ profile, hasContactSection }) {
  const { name, headline, about, email, location, socialLinks } = profile;
  const github = socialLinks?.github;
  const linkedin = socialLinks?.linkedin;
  const portfolioUrl = socialLinks?.portfolio;

  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-grid-pattern">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[640px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-3xl space-y-6">
          {location && (
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface/90 px-3.5 py-1 text-xs font-medium text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-indigo-400" />
              <span>{location}</span>
            </div>
          )}

          {name && (
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {name}
            </h1>
          )}

          {headline && (
            <p className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-xl font-semibold text-transparent sm:text-2xl">
              {headline}
            </p>
          )}

          {about && (
            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {about}
            </p>
          )}

          {(email || hasContactSection || github || linkedin || portfolioUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {email ? (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:brightness-110"
                >
                  <Mail className="h-4 w-4" />
                  Get in Touch
                </a>
              ) : hasContactSection ? (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:brightness-110"
                >
                  Contact Info
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              ) : null}

              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-indigo-500/40 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              )}

              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-indigo-500/40 hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-blue-400" />
                  LinkedIn
                </a>
              )}

              {portfolioUrl && (
                <a
                  href={portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-indigo-500/40 hover:text-white"
                >
                  <Globe className="h-4 w-4 text-purple-400" />
                  Website
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
