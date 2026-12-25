import { useMemo, useState } from 'react';
import { ExternalLink, Trophy } from 'lucide-react';
import { achievementCategories, achievements } from '../data/achievements';
import { EmptyState } from '../components/ui/EmptyState';
import { usePageTitle } from '../hooks/usePageTitle';

const EXAMPLE_SNIPPET = `{
  id: 'ach-1',
  title: 'Event or Academic Recognition',
  organization: 'College / Organiser Name',
  date: 'Month Year',
  category: 'Competitions',
  description: 'Factual description of the outcome.',
  proofUrl: ''
}`;

export function AchievementsPage() {
  usePageTitle('Achievements', 'Verified competitions, technical event milestones, and academic recognitions.');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(
    () =>
      category === 'All'
        ? achievements
        : achievements.filter((a) => a.category === category),
    [category]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div>
        <span className="font-mono text-xs uppercase tracking-wider text-teal-700 dark:text-teal-400">
          Milestones
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white">
          Achievements
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          Documenting genuine academic, technical, and competition achievements as they are earned.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {achievementCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              category === cat
                ? 'bg-navy-900 text-white border-navy-900 dark:bg-teal-600 dark:border-teal-600'
                : 'bg-white dark:bg-navy-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-teal-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Trophy}
          title={
            achievements.length === 0
              ? 'No Achievements Listed Yet'
              : `No achievements in "${category}"`
          }
          description="No fabricated awards or statistics are displayed. Add verified recognitions anytime inside the achievements data file."
          filePathHint="src/data/achievements.js"
          codeSnippet={achievements.length === 0 ? EXAMPLE_SNIPPET : undefined}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 shadow-subtle space-y-3"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                <span>{item.category}</span>
                <span>{item.date}</span>
              </div>
              <h2 className="text-lg font-bold text-navy-900 dark:text-white">{item.title}</h2>
              <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                {item.organization}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.description}
              </p>
              {item.proofUrl && (
                <a
                  href={item.proofUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                >
                  <span>View Proof</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
