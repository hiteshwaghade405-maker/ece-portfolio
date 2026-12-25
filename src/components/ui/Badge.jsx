import { STATUS_META } from '../../data/skills';

/**
 * Accessible status indicator badge for skills, roadmap items, and milestones.
 */
export function StatusBadge({ status, showDot = true, size = 'sm' }) {
  const meta = STATUS_META[status] || {
    label: status,
    bgLight: 'bg-slate-100 text-slate-700 border-slate-200',
    bgDark: 'dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    dot: 'bg-slate-400',
  };

  const sizeClass =
    size === 'xs'
      ? 'text-[11px] px-2 py-0.5 gap-1.5'
      : 'text-xs px-2.5 py-1 gap-1.5';

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border whitespace-nowrap ${sizeClass} ${meta.bgLight} ${meta.bgDark}`}
    >
      {showDot && (
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${meta.dot}`} aria-hidden="true" />
      )}
      {meta.label}
    </span>
  );
}
