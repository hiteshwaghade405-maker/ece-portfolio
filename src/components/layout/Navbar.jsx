import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { moreNavLinks, primaryNavLinks } from '../../data/navigation';
import { profile } from '../../data/profile';
import { useTheme } from '../../context/ThemeContext';

export function Navbar({ onOpenSearch }) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);
  const location = useLocation();

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [location.pathname, location.search]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isMoreActive = moreNavLinks.some((item) => location.pathname === item.to);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-navy-950/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Editable Logo / Monogram */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 group"
          aria-label="Go to homepage"
        >
          <span className="w-9 h-9 rounded-xl bg-navy-900 dark:bg-teal-600 text-white font-mono text-sm font-semibold flex items-center justify-center border border-teal-500/40 dark:border-teal-400/40 shadow-subtle group-hover:scale-[1.03] transition-transform">
            {profile.monogram}
          </span>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-sm font-bold text-navy-900 dark:text-white tracking-tight">
              {profile.isNamePlaceholder ? 'ECE Portfolio' : profile.shortName}
            </span>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              {profile.academicYear} • ECE
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {primaryNavLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60'
                    : link.highlight
                    ? 'text-navy-900 dark:text-slate-100 hover:text-teal-700 dark:hover:text-teal-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    : 'text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          {/* More Dropdown */}
          <div className="relative" ref={moreRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                isMoreActive || moreOpen
                  ? 'text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60'
                  : 'text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/70'
              }`}
            >
              <span>More</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.14 }}
                  role="menu"
                  className="absolute right-0 mt-2 w-64 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 shadow-elevated p-2"
                >
                  {moreNavLinks.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      className={({ isActive }) =>
                        `block px-3 py-2 rounded-xl transition-colors ${
                          isActive
                            ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                            : 'hover:bg-slate-100 dark:hover:bg-slate-800/80 text-navy-900 dark:text-slate-100'
                        }`
                      }
                    >
                      <div className="text-sm font-medium">{item.label}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {item.description}
                      </div>
                    </NavLink>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-navy-900 text-slate-500 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700 text-xs transition-colors"
            aria-label="Open global search"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden xl:inline font-mono text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-lg text-sm font-semibold bg-navy-900 text-white hover:bg-navy-800 dark:bg-teal-600 dark:hover:bg-teal-500 transition-colors"
          >
            Contact
          </Link>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-950 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-1.5">
                {primaryNavLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `px-3 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                        isActive
                          ? 'border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                          : 'border-slate-200/70 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>

              <div>
                <div className="px-1 mb-2 text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Portfolio Sections
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {moreNavLinks.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors ${
                          isActive
                            ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 font-medium'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <span className="text-xs text-slate-400">{item.description}</span>
                    </NavLink>
                  ))}
                </div>
              </div>

              <Link
                to="/contact"
                className="block w-full text-center px-4 py-2.5 rounded-xl text-sm font-semibold bg-navy-900 text-white dark:bg-teal-600"
              >
                Contact & Profiles
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
