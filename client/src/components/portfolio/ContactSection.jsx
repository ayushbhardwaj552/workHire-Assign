import { Copy, ExternalLink, Github, Globe, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import toast from 'react-hot-toast';
import { copyToClipboard } from '../../utils/fileValidation';

export function hasContactInfo(profile) {
  if (!profile) return false;
  return Boolean(
    profile.email ||
      profile.phone ||
      profile.location ||
      profile.socialLinks?.linkedin ||
      profile.socialLinks?.github ||
      profile.socialLinks?.portfolio
  );
}

export default function ContactSection({ profile }) {
  if (!hasContactInfo(profile)) return null;

  const { email, phone, location, socialLinks } = profile;

  const handleCopy = async (label, value) => {
    try {
      await copyToClipboard(value);
      toast.success(`${label} copied to clipboard`);
    } catch {
      toast.error(`Failed to copy ${label.toLowerCase()}`);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20">
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
          <Mail className="h-4 w-4" />
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-white">Contact & Links</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {email && (
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-card p-5">
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Email</p>
              <a
                href={`mailto:${email}`}
                className="mt-1 block truncate text-sm font-semibold text-white hover:text-indigo-300"
              >
                {email}
              </a>
            </div>
            <button
              type="button"
              onClick={() => handleCopy('Email', email)}
              aria-label="Copy email address"
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-white/10 bg-surface text-slate-300 transition-colors hover:border-indigo-500/40 hover:text-white"
            >
              <Copy className="h-4 w-4" />
            </button>
          </div>
        )}

        {phone && (
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-card p-5">
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-slate-400">
                <Phone className="h-3.5 w-3.5" />
                Phone
              </p>
              <p className="mt-1 truncate text-sm font-semibold text-white">{phone}</p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy('Phone number', phone)}
              aria-label="Copy phone number"
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-white/10 bg-surface text-slate-300 transition-colors hover:border-indigo-500/40 hover:text-white"
            >
              <Copy className="h-4 w-4" />
            </button>
          </div>
        )}

        {location && (
          <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-card p-5">
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-slate-400">
                <MapPin className="h-3.5 w-3.5" />
                Location
              </p>
              <p className="mt-1 truncate text-sm font-semibold text-white">{location}</p>
            </div>
          </div>
        )}

        {socialLinks?.linkedin && (
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-card p-5 transition-colors hover:border-indigo-500/40"
          >
            <div className="flex min-w-0 items-center gap-3">
              <Linkedin className="h-5 w-5 flex-shrink-0 text-blue-400" />
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  LinkedIn
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-white">
                  {socialLinks.linkedin.replace(/^https?:\/\/(www\.)?/i, '')}
                </p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 flex-shrink-0 text-slate-400" />
          </a>
        )}

        {socialLinks?.github && (
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-card p-5 transition-colors hover:border-indigo-500/40"
          >
            <div className="flex min-w-0 items-center gap-3">
              <Github className="h-5 w-5 flex-shrink-0 text-slate-200" />
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  GitHub
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-white">
                  {socialLinks.github.replace(/^https?:\/\/(www\.)?/i, '')}
                </p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 flex-shrink-0 text-slate-400" />
          </a>
        )}

        {socialLinks?.portfolio && (
          <a
            href={socialLinks.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-card p-5 transition-colors hover:border-indigo-500/40"
          >
            <div className="flex min-w-0 items-center gap-3">
              <Globe className="h-5 w-5 flex-shrink-0 text-purple-400" />
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Website
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-white">
                  {socialLinks.portfolio.replace(/^https?:\/\/(www\.)?/i, '')}
                </p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 flex-shrink-0 text-slate-400" />
          </a>
        )}
      </div>
    </section>
  );
}
