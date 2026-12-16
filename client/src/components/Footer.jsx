import { Link } from 'react-router-dom';
import { FileCode2, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-void">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <Link to="/" className="flex items-center gap-2 text-slate-100">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                <FileCode2 className="h-4 w-4 text-white" />
              </span>
              <span className="text-base font-bold tracking-tight">
                Resume<span className="text-indigo-400">2</span>Portfolio
              </span>
            </Link>
            <p className="max-w-md text-sm text-slate-400">
              AI-powered resume parsing and instant developer portfolio generation built with React,
              Express, and Google Gemini.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
            <Link to="/upload" className="transition-colors hover:text-white">
              Generate Portfolio
            </Link>
            <a
              href="https://github.com/ayushbhardwaj552/workHire-Assign"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-surface px-3.5 py-1.5 text-slate-300 transition-colors hover:border-indigo-500/40 hover:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub Repository
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Resume2Portfolio. All rights reserved.</p>
          <p>Zero manual entry • Privacy-first temporary PDF processing</p>
        </div>
      </div>
    </footer>
  );
}
