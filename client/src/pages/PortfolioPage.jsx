import { useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Download, FilePlus2, FileUp, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import AboutSection from '../components/portfolio/AboutSection';
import CertificationsSection from '../components/portfolio/CertificationsSection';
import ContactSection, { hasContactInfo } from '../components/portfolio/ContactSection';
import EducationTimeline from '../components/portfolio/EducationTimeline';
import ExperienceTimeline from '../components/portfolio/ExperienceTimeline';
import PortfolioHero from '../components/portfolio/PortfolioHero';
import PortfolioNav from '../components/portfolio/PortfolioNav';
import ProjectsSection from '../components/portfolio/ProjectsSection';
import SkillsSection, { hasAnySkills } from '../components/portfolio/SkillsSection';
import { usePortfolio } from '../context/PortfolioContext';

export default function PortfolioPage() {
  const navigate = useNavigate();
  const { profile, clearPortfolioData } = usePortfolio();

  useEffect(() => {
    if (profile?.name) {
      document.title = `${profile.name} — Portfolio`;
    } else {
      document.title = 'Generated Portfolio — Resume2Portfolio';
    }
    return () => {
      document.title = 'Resume2Portfolio — AI-Powered Resume to Portfolio Generator';
    };
  }, [profile]);

  const navItems = useMemo(() => {
    if (!profile) return [];
    const items = [];
    if (profile.about) items.push({ id: 'about', label: 'About' });
    if (profile.experience?.length > 0) items.push({ id: 'experience', label: 'Experience' });
    if (hasAnySkills(profile.skills)) items.push({ id: 'skills', label: 'Skills' });
    if (profile.projects?.length > 0) items.push({ id: 'projects', label: 'Projects' });
    if (profile.education?.length > 0) items.push({ id: 'education', label: 'Education' });
    if (profile.certifications?.length > 0 || profile.achievements?.length > 0) {
      items.push({ id: 'achievements', label: 'Achievements' });
    }
    if (hasContactInfo(profile)) items.push({ id: 'contact', label: 'Contact' });
    return items;
  }, [profile]);

  const handleDownloadPdf = async () => {
    try {
      const { downloadPortfolioAsPdf } = await import('../utils/pdfExport');
      downloadPortfolioAsPdf(profile);
      toast.success('Portfolio PDF downloaded!');
    } catch {
      toast.error('Failed to generate PDF file.');
    }
  };

  const handleGenerateAnother = () => {
    clearPortfolioData();
    navigate('/upload');
  };

  if (!profile) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-void px-4 text-center text-slate-100">
        <div className="max-w-md rounded-2xl border border-white/10 bg-card p-8 shadow-card">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
            <Sparkles className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-bold text-white">No Portfolio Generated Yet</h1>
          <p className="mt-2 text-sm text-slate-400">
            Upload your PDF resume to automatically generate your personalized developer portfolio.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              to="/upload"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
            >
              <FileUp className="h-4 w-4" />
              Upload Resume
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-surface px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white"
            >
              Back Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const showContact = hasContactInfo(profile);

  return (
    <div className="min-h-screen bg-void text-slate-100">
      <PortfolioNav
        name={profile.name}
        navItems={navItems}
        onDownloadPdf={handleDownloadPdf}
        onGenerateAnother={handleGenerateAnother}
      />

      <PortfolioHero profile={profile} hasContactSection={showContact} />

      <main className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 lg:px-8">
        <AboutSection profile={profile} />
        <ExperienceTimeline experience={profile.experience} />
        <SkillsSection skills={profile.skills} />
        <ProjectsSection projects={profile.projects} />
        <EducationTimeline education={profile.education} />
        <CertificationsSection
          certifications={profile.certifications}
          achievements={profile.achievements}
        />
        <ContactSection profile={profile} />
      </main>

      {/* Portfolio Actions Footer */}
      <footer className="border-t border-white/[0.08] bg-surface/40">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-white">
              {profile.name ? `${profile.name}'s Portfolio` : 'Generated Portfolio'}
            </p>
            <p className="text-xs text-slate-400">
              Automatically generated from resume via{' '}
              <Link to="/" className="text-indigo-400 hover:underline">
                Resume2Portfolio
              </Link>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-card px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-indigo-500/40 hover:text-white"
            >
              <Download className="h-4 w-4 text-indigo-400" />
              Download Portfolio as PDF
            </button>
            <button
              type="button"
              onClick={handleGenerateAnother}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:brightness-110"
            >
              <FilePlus2 className="h-4 w-4" />
              Generate Another Portfolio
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
