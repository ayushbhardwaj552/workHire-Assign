import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Cpu,
  FileUp,
  LayoutTemplate,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wand2,
  Zap,
} from 'lucide-react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import ResumeTransformPreview from '../components/ResumeTransformPreview';

const FEATURES = [
  {
    icon: Cpu,
    title: 'AI-Powered Resume Extraction',
    description:
      'Extracts text and embedded hyperlinks from PDF resumes, then structures every detail into clean JSON using Google Gemini.',
    accent: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  },
  {
    icon: Zap,
    title: 'Instant Portfolio Generation',
    description:
      'Go from a static PDF to an interactive, multi-section developer portfolio in seconds—ready to showcase or export.',
    accent: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  },
  {
    icon: LayoutTemplate,
    title: 'Professional Responsive Design',
    description:
      'Adaptive timelines, categorized skill badges, and project cards crafted to look sharp across desktop, tablet, and mobile.',
    accent: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  },
  {
    icon: UserCheck,
    title: 'Zero Manual Data Entry',
    description:
      'No tedious forms to fill out. Missing sections are omitted automatically and factual details are never invented.',
    accent: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    icon: ShieldCheck,
    title: 'Secure PDF Processing',
    description:
      'Strict file validation, 5 MB limit, rate limiting, and immediate temporary file cleanup after extraction completes.',
    accent: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  },
];

const STEPS = [
  {
    number: '01',
    icon: FileUp,
    title: 'Upload Resume',
    description:
      'Drag and drop your PDF resume (up to 5 MB). Our server validates the file format and extracts raw text plus embedded URLs.',
  },
  {
    number: '02',
    icon: Wand2,
    title: 'AI Extracts Information',
    description:
      'Google Gemini analyzes your resume as untrusted data, categorizing skills, experience, education, and projects without hallucination.',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Generate Portfolio',
    description:
      'Your validated profile renders immediately into a dark-themed developer portfolio with one-click PDF export and contact copying.',
  },
];

export default function LandingPage() {
  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-void text-slate-100">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-white/[0.06] bg-grid-pattern">
          <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[130px]" />

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:px-8">
            <div className="space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                Powered by Google Gemini AI & Structured Extraction
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                Your Resume Deserves{' '}
                <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  More Than a PDF.
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Upload your PDF resume and let AI automatically transform your experience, projects,
                and skills into a sleek, responsive developer portfolio—no manual forms or templates
                required.
              </p>

              <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  to="/upload"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  Generate My Portfolio
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={scrollToHowItWorks}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-surface/80 px-6 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-white/20 hover:bg-surface hover:text-white"
                >
                  See How It Works
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  100% Automatic Parsing
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  Fact-Preserving AI
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                  Instant PDF Export
                </span>
              </div>
            </div>

            <ResumeTransformPreview />
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
              Capabilities
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built for Engineers Who Value Craft
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Every stage from PDF parsing to portfolio rendering is engineered for accuracy,
              security, and clean presentation.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              // Top row 2 wide cards (3 cols each), bottom row 3 cards (2 cols each) on lg
              const spanClass = index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
              return (
                <div
                  key={feature.title}
                  className={`group rounded-2xl border border-white/[0.08] bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/35 hover:bg-card-hover ${spanClass}`}
                >
                  <div
                    className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border ${feature.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* How It Works Section */}
        <section
          id="how-it-works"
          className="border-y border-white/[0.06] bg-surface/50 py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                Workflow
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Three Steps From PDF to Live Portfolio
              </h2>
              <p className="mt-3 text-base text-slate-400">
                Upload once and watch your structured professional profile come to life.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
              {STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.number}
                    className="relative rounded-2xl border border-white/[0.08] bg-card p-6 shadow-card"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 text-indigo-300 ring-1 ring-indigo-500/30">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-2xl font-bold text-slate-700">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-card via-surface to-void p-8 text-center shadow-2xl sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-purple-600/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-blue-600/20 blur-3xl" />

            <div className="relative space-y-5">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Ready to Turn Your Resume Into a Portfolio?
              </h2>
              <p className="mx-auto max-w-xl text-sm text-slate-300 sm:text-base">
                Upload your PDF resume now and get a clean, structured, dark-themed developer
                portfolio in seconds.
              </p>
              <div>
                <Link
                  to="/upload"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:brightness-110"
                >
                  Generate My Portfolio
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
