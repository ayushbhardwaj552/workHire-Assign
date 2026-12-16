import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FileCode2, Menu, Sparkles, X } from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionNav = (sectionId) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-void/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-slate-100 transition-opacity hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 shadow-glow">
            <FileCode2 className="h-5 w-5 text-white" />
          </span>
          <span className="text-lg font-bold tracking-tight">
            Resume<span className="text-indigo-400">2</span>Portfolio
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            to="/"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Home
          </Link>
          <button
            type="button"
            onClick={() => handleSectionNav('how-it-works')}
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => handleSectionNav('features')}
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Features
          </button>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/upload"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:brightness-110 active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4" />
            Get Started
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-surface p-2 text-slate-300 hover:text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-surface/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              Home
            </Link>
            <button
              type="button"
              onClick={() => handleSectionNav('how-it-works')}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => handleSectionNav('features')}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              Features
            </button>
            <Link
              to="/upload"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Sparkles className="h-4 w-4" />
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
