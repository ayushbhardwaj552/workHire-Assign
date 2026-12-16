import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, FilePlus2, Menu, X } from 'lucide-react';

function getInitials(name) {
  if (!name) return 'P';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function PortfolioNav({ name, navItems, onDownloadPdf, onGenerateAnother }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-void/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            title="Back to Resume2Portfolio Home"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-xs font-bold text-white shadow-glow transition-transform hover:scale-105"
          >
            {getInitials(name)}
          </Link>
          <span className="max-w-[180px] truncate text-sm font-semibold text-white sm:max-w-xs">
            {name || 'Developer Portfolio'}
          </span>
        </div>

        {/* Section links */}
        {navItems.length > 0 && (
          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="text-xs font-medium text-slate-300 transition-colors hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onDownloadPdf}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-surface px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-indigo-500/40 hover:text-white"
          >
            <Download className="h-3.5 w-3.5 text-indigo-400" />
            Download PDF
          </button>
          <button
            type="button"
            onClick={onGenerateAnother}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:brightness-110"
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            Generate Another
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle portfolio menu"
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-surface p-2 text-slate-300 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-surface/95 px-4 py-4 backdrop-blur-xl md:hidden">
          {navItems.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="rounded-lg border border-white/10 bg-card px-3 py-1.5 text-xs font-medium text-slate-200"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDownloadPdf();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-card px-4 py-2.5 text-xs font-semibold text-slate-200"
            >
              <Download className="h-4 w-4 text-indigo-400" />
              Download Portfolio as PDF
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onGenerateAnother();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white"
            >
              <FilePlus2 className="h-4 w-4" />
              Generate Another Portfolio
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
