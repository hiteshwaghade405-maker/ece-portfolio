import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronRight, Compass, X } from 'lucide-react';
import { StatusBadge } from '../ui/Badge';
import { STATUS_META } from '../../data/skills';

/**
 * Right-hand detail drawer displaying full context for the selected node.
 * Shows honest learning status and stage bar rather than invented numeric claims.
 */
export function NodeDetailPanel({ node, onClose, onSelectChild, onExpandNode, onReturnCenter }) {
  const statusInfo = node?.status ? STATUS_META[node.status] : null;
  const stageLevel = statusInfo?.level || 0;

  return (
    <AnimatePresence>
      {node && (
        <motion.aside
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.18 }}
          aria-label="Selected node details"
          className="absolute right-3 top-3 bottom-3 z-30 w-[calc(100%-1.5rem)] max-w-sm rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-navy-900/95 backdrop-blur-md shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Accent top line */}
          <div
            className="h-1 w-full shrink-0"
            style={{ backgroundColor: node.color || node.parentColor || '#0f766e' }}
          />

          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {node.parentLabel || node.category}
              </div>
              <h3 className="mt-1 text-base font-bold text-navy-900 dark:text-white leading-snug">
                {node.fullLabel || node.label}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close detail panel"
              className="p-1.5 rounded-lg text-slate-400 hover:text-navy-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-5">
            {node.status && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Current Status
                  </span>
                  <StatusBadge status={node.status} />
                </div>

                {/* Qualitative progression steps (no fake %) */}
                {stageLevel > 0 && (
                  <div className="pt-1">
                    <div className="grid grid-cols-5 gap-1">
                      {[1, 2, 3, 4, 5].map((step) => (
                        <div
                          key={step}
                          className={`h-1.5 rounded-full transition-colors ${
                            step <= stageLevel
                              ? 'bg-teal-600 dark:bg-teal-400'
                              : 'bg-slate-200 dark:bg-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>Learning</span>
                      <span>Practicing</span>
                      <span>Applied / Done</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Overview
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {node.description}
              </p>
            </div>

            {node.children && node.children.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Included Items ({node.children.length})
                  </h4>
                  {onExpandNode && (
                    <button
                      type="button"
                      onClick={() => onExpandNode(node.id)}
                      className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline"
                    >
                      Expand on Map
                    </button>
                  )}
                </div>
                <ul className="space-y-1.5">
                  {node.children.map((child) => (
                    <li key={child.id}>
                      <button
                        type="button"
                        onClick={() =>
                          onSelectChild({
                            ...child,
                            parentColor: node.color || node.parentColor,
                            parentLabel: node.label,
                          })
                        }
                        className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-navy-950/50 hover:border-teal-500/60 text-left transition-colors group"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-navy-900 dark:text-slate-100 truncate">
                            {child.label}
                          </div>
                          {child.status && (
                            <div className="text-[10px] text-slate-500 dark:text-slate-400">
                              {child.status}
                            </div>
                          )}
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-600 shrink-0" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-navy-950/60 flex flex-col gap-2">
            {node.route && (
              <Link
                to={node.route}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-navy-900 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-navy-800 dark:hover:bg-teal-500 transition-colors"
              >
                <span>{node.routeLabel || 'Open Section'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            )}
            <button
              type="button"
              onClick={onReturnCenter}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-colors"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Back to Central Identity</span>
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
