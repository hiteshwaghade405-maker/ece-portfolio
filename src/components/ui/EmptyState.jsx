import { FileCode2 } from 'lucide-react';

/**
 * Clean, honest empty state component used when verified records
 * (certificates, achievements, etc.) have not yet been supplied.
 */
export function EmptyState({
  icon: Icon = FileCode2,
  title,
  description,
  filePathHint,
  codeSnippet,
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-navy-900/50 p-8 sm:p-10 text-center max-w-2xl mx-auto">
      <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center mx-auto mb-4 text-slate-500 dark:text-slate-400">
        <Icon className="w-6 h-6" strokeWidth={1.75} />
      </div>
      <h3 className="text-lg font-semibold text-navy-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        {description}
      </p>
      {filePathHint && (
        <div className="mt-5 inline-flex items-center gap-2 text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
          <span>Edit file:</span>
          <strong className="text-teal-700 dark:text-teal-400">{filePathHint}</strong>
        </div>
      )}
      {codeSnippet && (
        <pre className="mt-4 text-left text-xs font-mono bg-navy-950 text-slate-200 p-4 rounded-xl overflow-x-auto border border-slate-800">
          <code>{codeSnippet}</code>
        </pre>
      )}
    </div>
  );
}
