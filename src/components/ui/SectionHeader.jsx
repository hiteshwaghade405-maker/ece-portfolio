/**
 * Consistent editorial section header with optional monospace index/eyebrow.
 */
export function SectionHeader({ eyebrow, title, description, action, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center items-center mx-auto max-w-2xl' : 'items-start';

  return (
    <div
      className={`flex flex-col ${
        align === 'left' ? 'md:flex-row md:items-end md:justify-between' : ''
      } gap-4 mb-10`}
    >
      <div className={`flex flex-col ${alignClass} max-w-3xl`}>
        {eyebrow && (
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-2">
            {eyebrow}
          </span>
        )}
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900 dark:text-white">
          {title}
        </h2>
        {description && (
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
