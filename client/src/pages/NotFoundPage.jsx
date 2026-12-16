import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-void text-slate-100">
      <Navbar />
      <main className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-28 text-center">
        <span className="font-mono text-sm font-semibold text-indigo-400">404</span>
        <h1 className="mt-2 text-3xl font-bold text-white">Page Not Found</h1>
        <p className="mt-3 text-sm text-slate-400">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </main>
    </div>
  );
}
