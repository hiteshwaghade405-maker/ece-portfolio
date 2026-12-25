import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Compass, FolderGit2, Layers, Search, X } from 'lucide-react';
import { allRoutes } from '../../data/navigation';
import { projects } from '../../data/projects';
import {
  businessSkills,
  careerGoals,
  getAllTechnicalSkills,
  softSkills,
} from '../../data/skills';

/**
 * Keyboard-accessible global search modal (Ctrl+K / Cmd+K).
 * Searches pages, skills, career goals, and projects simultaneously.
 */
export function GlobalSearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const searchIndex = useMemo(() => {
    const pageItems = allRoutes.map((r) => ({
      id: `page-${r.to}`,
      title: r.label,
      subtitle: 'Page / Section',
      to: r.to,
      type: 'page',
      keywords: r.keywords.join(' '),
    }));

    const projectItems = projects.map((p) => ({
      id: `proj-${p.id}`,
      title: p.title,
      subtitle: `Project • ${p.status}`,
      to: `/projects/${p.slug}`,
      type: 'project',
      keywords: `${p.category} ${p.shortDescription} ${p.softwareAndTech.join(' ')}`,
    }));

    const techItems = getAllTechnicalSkills().map((s) => ({
      id: `tech-${s.id}`,
      title: s.name,
      subtitle: `Technical • ${s.group} (${s.status})`,
      to: `/network?focus=${encodeURIComponent(s.name)}`,
      type: 'skill',
      keywords: `${s.group} ${s.description} ${s.status}`,
    }));

    const softItems = softSkills.map((s) => ({
      id: `soft-${s.id}`,
      title: s.name,
      subtitle: `Soft Skill (${s.status})`,
      to: `/skills?tab=soft`,
      type: 'skill',
      keywords: `${s.description} ${s.status}`,
    }));

    const bizItems = businessSkills.map((s) => ({
      id: `biz-${s.id}`,
      title: s.name,
      subtitle: `Business Skill (${s.status})`,
      to: `/skills?tab=business`,
      type: 'skill',
      keywords: `${s.description} ${s.status}`,
    }));

    const goalItems = careerGoals.map((g) => ({
      id: `goal-${g.id}`,
      title: g.name,
      subtitle: `Career Goal (${g.status})`,
      to: `/network?focus=${encodeURIComponent(g.name)}`,
      type: 'goal',
      keywords: `${g.description}`,
    }));

    return [...pageItems, ...projectItems, ...techItems, ...softItems, ...bizItems, ...goalItems];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return searchIndex.filter((i) => i.type === 'page').slice(0, 8);
    }
    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [query, searchIndex]);

  const handleSelect = (to) => {
    onClose();
    navigate(to);
  };

  const getIcon = (type) => {
    if (type === 'project') return FolderGit2;
    if (type === 'skill') return Layers;
    return Compass;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Global portfolio search"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy-950/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            className="relative w-full max-w-xl rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search skills, projects, pages, career goals..."
                className="w-full bg-transparent text-sm text-navy-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  No matches found for "{query}". Try searching for "VHDL", "ESP32", "HealthConnect", or "Roadmap".
                </div>
              ) : (
                <ul className="space-y-0.5">
                  {results.map((item) => {
                    const Icon = getIcon(item.type);
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => handleSelect(item.to)}
                          className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors group"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 group-hover:text-teal-700 dark:group-hover:text-teal-400 shrink-0">
                              <Icon className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm font-medium text-navy-900 dark:text-slate-100 truncate">
                                {item.title}
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                {item.subtitle}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-teal-600 dark:group-hover:text-teal-400 shrink-0" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between px-4 py-2.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-navy-950/60 text-[11px] text-slate-500 dark:text-slate-400">
              <span>Navigate to skills directly in the Interactive Network</span>
              <kbd className="font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                Esc
              </kbd>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
