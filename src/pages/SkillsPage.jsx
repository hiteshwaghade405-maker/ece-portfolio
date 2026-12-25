import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Briefcase, Cpu, MessageSquare, Network, Search } from 'lucide-react';
import {
  businessSkills,
  getAllTechnicalSkills,
  getSkillStatusCounts,
  softSkills,
  technicalSkillGroups,
} from '../data/skills';
import { StatusBadge } from '../components/ui/Badge';
import { usePageTitle } from '../hooks/usePageTitle';

const TABS = [
  { id: 'technical', label: 'Technical Skills', icon: Cpu },
  { id: 'soft', label: 'Soft & Communication', icon: MessageSquare },
  { id: 'business', label: 'Business & Professional', icon: Briefcase },
];

const STATUS_FILTERS = ['All', 'Learning', 'Beginner', 'Practicing', 'Intermediate', 'Project Applied', 'Completed', 'Planned', 'Interest'];

export function SkillsPage() {
  usePageTitle('Skills', 'Structured overview of technical, communication, and business skills with honest learning statuses.');
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = TABS.some((t) => t.id === searchParams.get('tab'))
    ? searchParams.get('tab')
    : 'technical';

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const setTab = (tabId) => {
    setSearchParams({ tab: tabId });
    setStatusFilter('All');
    setQuery('');
  };

  const currentItems = useMemo(() => {
    if (activeTab === 'soft') return softSkills;
    if (activeTab === 'business') return businessSkills;
    return getAllTechnicalSkills();
  }, [activeTab]);

  const chartData = useMemo(() => getSkillStatusCounts(currentItems), [currentItems]);

  const matches = (item) => {
    const q = query.trim().toLowerCase();
    const okStatus = statusFilter === 'All' || item.status === statusFilter;
    const okQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return okStatus && okQuery;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-wider text-teal-700 dark:text-teal-400">
            Skills Directory
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white">
            Technical, Soft &amp; Business Skills
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Every skill is labelled honestly by current learning status—no inflated claims or invented proficiency percentages. Edit everything from{' '}
            <code className="font-mono text-teal-700 dark:text-teal-400">src/data/skills.js</code>.
          </p>
        </div>

        <Link
          to="/network"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold hover:bg-navy-800 dark:hover:bg-teal-500 transition-colors shrink-0"
        >
          <Network className="w-4 h-4" />
          <span>View in Skill Network</span>
        </Link>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                isActive
                  ? 'bg-navy-900 text-white border-navy-900 dark:bg-teal-600 dark:border-teal-600'
                  : 'bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-teal-500'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Status Distribution Chart + Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-5 shadow-subtle space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${activeTab} skills...`}
              className="w-full pl-9 pr-4 py-2 rounded-xl text-sm bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-teal-600 dark:focus:border-teal-400"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {STATUS_FILTERS.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                  statusFilter === status
                    ? 'bg-teal-50 dark:bg-teal-950/60 border-teal-300 dark:border-teal-700 text-teal-800 dark:text-teal-300'
                    : 'bg-transparent border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Honest Recharts Inventory Breakdown */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-5 shadow-subtle flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Topic Count by Status ({currentItems.length})
            </h2>
          </div>
          <div className="h-36 w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 6, right: 6, left: -24, bottom: 0 }}>
                <XAxis
                  dataKey="status"
                  tick={{ fontSize: 10, fill: '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 10, fill: '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(148, 163, 184, 0.12)' }}
                  contentStyle={{
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={38}>
                  {chartData.map((entry) => (
                    <Cell key={entry.status} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Skills Listings */}
      {activeTab === 'technical' ? (
        <div className="space-y-8">
          {technicalSkillGroups.map((group) => {
            const visible = group.items.filter(matches);
            if (visible.length === 0) return null;
            return (
              <section key={group.id} className="space-y-4">
                <div>
                  <h2 className="text-xl font-bold text-navy-900 dark:text-white">{group.title}</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {group.description}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {visible.map((skill) => (
                    <div
                      key={skill.id}
                      className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 shadow-subtle flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-navy-900 dark:text-white">
                          {skill.name}
                        </h3>
                        <StatusBadge status={skill.status} size="xs" />
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentItems.filter(matches).map((skill) => (
            <div
              key={skill.id}
              className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 shadow-subtle flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-bold text-navy-900 dark:text-white">{skill.name}</h3>
                <StatusBadge status={skill.status} size="xs" />
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
