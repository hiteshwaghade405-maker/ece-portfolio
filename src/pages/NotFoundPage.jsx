import { Link } from 'react-router-dom';
import { ArrowLeft, Network } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';

export function NotFoundPage() {
  usePageTitle('Page Not Found');

  return (
    <div className="max-w-xl mx-auto px-4 py-28 text-center space-y-5">
      <div className="font-mono text-sm uppercase tracking-widest text-teal-700 dark:text-teal-400">
        Error 404
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 dark:text-white">
        Signal Not Found
      </h1>
      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        The page you requested does not exist or may have moved. Return to the homepage or explore the interactive skill network.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back Home</span>
        </Link>
        <Link
          to="/network"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-navy-900 dark:text-white"
        >
          <Network className="w-4 h-4" />
          <span>Skill Network</span>
        </Link>
      </div>
    </div>
  );
}
