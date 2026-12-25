import { useState } from 'react';
import {
  Award,
  Briefcase,
  ChevronDown,
  ChevronRight,
  Cpu,
  FolderGit2,
  GraduationCap,
  MessageSquare,
  Sparkles,
  Target,
} from 'lucide-react';
import { StatusBadge } from '../ui/Badge';

const ICON_MAP = {
  Cpu,
  MessageSquare,
  Briefcase,
  FolderGit2,
  Target,
  Sparkles,
  Award,
  GraduationCap,
};

/**
 * Mobile-friendly expandable accordion / tree alternative for the Interactive Skill Network.
 * Also available on desktop as a structured accessibility view toggle.
 */
export function MobileSkillTree({ tree, searchQuery, onSelectNode }) {
  const [openBranches, setOpenBranches] = useState(() => new Set(['branch-tech']));
  const [openSubs, setOpenSubs] = useState(() => new Set(['sub-programming']));
  const q = searchQuery.trim().toLowerCase();

  const toggleBranch = (id) => {
    setOpenBranches((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSub = (id) => {
    setOpenSubs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const matches = (node) =>
    !q ||
    node.label.toLowerCase().includes(q) ||
    (node.description && node.description.toLowerCase().includes(q)) ||
    (node.status && node.status.toLowerCase().includes(q));

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-3">
      {/* Central Identity Header */}
      <button
        type="button"
        onClick={() => onSelectNode(tree)}
        className="w-full text-left p-4 rounded-2xl bg-navy-900 dark:bg-slate-900 border border-teal-500/60 text-white shadow-card"
      >
        <div className="font-mono text-[10px] uppercase tracking-widest text-teal-300">
          Central Node
        </div>
        <div className="text-base font-bold mt-0.5">{tree.label}</div>
        <div className="text-xs text-slate-300 mt-1">{tree.subtitle}</div>
      </button>

      {/* Branches */}
      <div className="space-y-2.5 pl-3 border-l-2 border-slate-200 dark:border-slate-800 ml-4">
        {tree.children.map((branch) => {
          const Icon = ICON_MAP[branch.icon] || Cpu;
          const visibleChildren = branch.children.filter((c) => {
            if (!q) return true;
            if (matches(c)) return true;
            return c.children && c.children.some(matches);
          });

          if (q && !matches(branch) && visibleChildren.length === 0) return null;

          const isOpen = q ? true : openBranches.has(branch.id);

          return (
            <div
              key={branch.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleBranch(branch.id)}
                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: branch.color }}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-navy-900 dark:text-white truncate">
                      {branch.label}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {branch.children.length} {branch.id === 'branch-tech' ? 'subcategories' : 'items'}
                    </div>
                  </div>
                </div>
                {isOpen ? (
                  <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-1 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  {visibleChildren.map((child) => {
                    const hasSubs = child.children && child.children.length > 0;
                    if (hasSubs) {
                      const subItems = q ? child.children.filter(matches) : child.children;
                      const subOpen = q ? true : openSubs.has(child.id);
                      return (
                        <div
                          key={child.id}
                          className="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-navy-950/60"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSub(child.id)}
                            className="w-full px-3 py-2 flex items-center justify-between text-left"
                          >
                            <span className="text-xs font-semibold text-navy-900 dark:text-slate-100">
                              {child.label} ({subItems.length})
                            </span>
                            {subOpen ? (
                              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                            )}
                          </button>
                          {subOpen && (
                            <div className="px-3 pb-3 flex flex-wrap gap-1.5">
                              {subItems.map((item) => (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() =>
                                    onSelectNode({
                                      ...item,
                                      parentColor: branch.color,
                                      parentLabel: `${branch.label} / ${child.label}`,
                                    })
                                  }
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-700 hover:border-teal-500 text-navy-900 dark:text-slate-100"
                                >
                                  <span>{item.label}</span>
                                  <span className="text-[10px] text-slate-400">• {item.status}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    }

                    return (
                      <button
                        key={child.id}
                        type="button"
                        onClick={() =>
                          onSelectNode({
                            ...child,
                            parentColor: branch.color,
                            parentLabel: branch.label,
                          })
                        }
                        className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-navy-950/60 hover:border-teal-500 text-left transition-colors"
                      >
                        <span className="text-xs font-medium text-navy-900 dark:text-slate-100 truncate">
                          {child.label}
                        </span>
                        {child.status && <StatusBadge status={child.status} size="xs" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
