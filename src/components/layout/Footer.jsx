import { Link } from 'react-router-dom';
import { ExternalLink, MapPin } from 'lucide-react';
import { profile } from '../../data/profile';
import { getActiveSocialLinks } from '../../data/socialLinks';

export function Footer() {
  const activeLinks = getActiveSocialLinks();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-950 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Identity column */}
          <div className="md:col-span-5 space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-navy-900 dark:bg-teal-600 text-white font-mono text-xs font-semibold flex items-center justify-center">
                {profile.monogram}
              </span>
              <span className="font-bold text-navy-900 dark:text-white tracking-tight">
                {profile.isNamePlaceholder ? 'ECE Engineering Portfolio' : profile.fullName}
              </span>
            </Link>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              {profile.siteMeta.brandTagline}. Currently {profile.academicYear} at{' '}
              {profile.institution}.
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="w-3.5 h-3.5" />
              <span>{profile.location}</span>
            </div>
          </div>

          {/* Core navigation */}
          <div className="md:col-span-2 space-y-2.5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Core
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li><Link to="/" className="hover:text-teal-700 dark:hover:text-teal-400">Home</Link></li>
              <li><Link to="/network" className="hover:text-teal-700 dark:hover:text-teal-400">Skill Network</Link></li>
              <li><Link to="/projects" className="hover:text-teal-700 dark:hover:text-teal-400">Projects</Link></li>
              <li><Link to="/skills" className="hover:text-teal-700 dark:hover:text-teal-400">Skills</Link></li>
              <li><Link to="/roadmap" className="hover:text-teal-700 dark:hover:text-teal-400">Career Roadmap</Link></li>
            </ul>
          </div>

          {/* Background navigation */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Profile
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li><Link to="/about" className="hover:text-teal-700 dark:hover:text-teal-400">About Me</Link></li>
              <li><Link to="/education" className="hover:text-teal-700 dark:hover:text-teal-400">Education</Link></li>
              <li><Link to="/experience" className="hover:text-teal-700 dark:hover:text-teal-400">Experience & Activities</Link></li>
              <li><Link to="/certificates" className="hover:text-teal-700 dark:hover:text-teal-400">Certificates</Link></li>
              <li><Link to="/resume" className="hover:text-teal-700 dark:hover:text-teal-400">Resume & Video</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-2 space-y-2.5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Connect
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li><Link to="/contact" className="hover:text-teal-700 dark:hover:text-teal-400">Contact Form</Link></li>
              {activeLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-teal-700 dark:hover:text-teal-400"
                  >
                    <span>{link.platform}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
              {activeLinks.length === 0 && (
                <li className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed">
                  Add social links in <code className="font-mono">socialLinks.js</code>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>
            © {new Date().getFullYear()} {profile.isNamePlaceholder ? '[Your Full Name]' : profile.fullName}. All content editable in <code className="font-mono">src/data/</code>.
          </span>
          <span>Built with React, Vite, Tailwind CSS &amp; React Flow</span>
        </div>
      </div>
    </footer>
  );
}
