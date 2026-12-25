import { Handle, Position } from '@xyflow/react';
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
import { STATUS_META } from '../../data/skills';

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
 * Central Digital Identity Node
 */
export function IdentityNode({ data }) {
  return (
    <div
      onClick={data.onSelect}
      className={`cursor-pointer select-none px-6 py-4 rounded-2xl border-2 bg-navy-900 dark:bg-slate-900 text-white shadow-elevated transition-all duration-200 min-w-[230px] text-center ${
        data.isSelected
          ? 'border-teal-400 ring-4 ring-teal-500/20'
          : 'border-teal-500/70 hover:border-teal-400'
      }`}
    >
      <Handle id="left" type="source" position={Position.Left} className="!opacity-0" />
      <Handle id="right" type="source" position={Position.Right} className="!opacity-0" />

      <div className="w-10 h-10 rounded-xl bg-teal-600/25 border border-teal-400/50 text-teal-300 font-mono font-bold text-sm flex items-center justify-center mx-auto mb-2.5">
        {data.monogram}
      </div>
      <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-teal-300 mb-0.5">
        Portfolio Core
      </div>
      <div className="text-sm font-bold tracking-tight">{data.label}</div>
      <div className="text-[11px] text-slate-300 mt-1">{data.subtitle}</div>
    </div>
  );
}

/**
 * Main Branch Node (8 primary categories)
 */
export function BranchNode({ data }) {
  const Icon = ICON_MAP[data.icon] || Cpu;
  const countLabel = `${data.totalCount} ${data.totalCount === 1 ? 'item' : 'items'}`;

  return (
    <div
      className={`select-none rounded-xl border bg-white dark:bg-navy-900 shadow-card transition-all duration-200 w-[225px] overflow-hidden ${
        data.dimmed ? 'opacity-25' : 'opacity-100'
      } ${
        data.isMatch
          ? 'ring-2 ring-teal-500 border-teal-500'
          : data.isSelected
          ? 'border-teal-600 dark:border-teal-400 ring-2 ring-teal-500/20'
          : 'border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500'
      }`}
    >
      <Handle id="left" type="target" position={Position.Left} className="!opacity-0" />
      <Handle id="right" type="target" position={Position.Right} className="!opacity-0" />
      <Handle id="left" type="source" position={Position.Left} className="!opacity-0" />
      <Handle id="right" type="source" position={Position.Right} className="!opacity-0" />

      <div className="h-1 w-full" style={{ backgroundColor: data.color }} />

      <div className="px-3 py-2.5 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={data.onSelect}
          className="nodrag nopan flex items-center gap-2.5 text-left min-w-0 flex-1"
        >
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-white"
            style={{ backgroundColor: data.color }}
          >
            <Icon className="w-4 h-4" strokeWidth={2} />
          </span>
          <div className="min-w-0">
            <div className="text-xs font-bold text-navy-900 dark:text-white leading-tight truncate">
              {data.label}
            </div>
            <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
              {countLabel}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            data.onToggle();
          }}
          aria-label={data.isExpanded ? `Collapse ${data.label}` : `Expand ${data.label}`}
          className="nodrag nopan p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors shrink-0"
        >
          {data.isExpanded ? (
            <ChevronDown className="w-3.5 h-3.5" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
    </div>
  );
}

/**
 * Technical Subcategory Node (Programming, Electronics, Embedded, Tools, Emerging)
 */
export function SubcategoryNode({ data }) {
  return (
    <div
      className={`select-none rounded-xl border bg-slate-50 dark:bg-navy-900/95 shadow-subtle transition-all duration-200 w-[205px] px-3 py-2 flex items-center justify-between gap-2 ${
        data.dimmed ? 'opacity-25' : 'opacity-100'
      } ${
        data.isMatch
          ? 'ring-2 ring-teal-500 border-teal-500'
          : data.isSelected
          ? 'border-teal-600 dark:border-teal-400 ring-2 ring-teal-500/20'
          : 'border-slate-300 dark:border-slate-700 hover:border-teal-500/70'
      }`}
    >
      <Handle id="left" type="target" position={Position.Left} className="!opacity-0" />
      <Handle id="right" type="target" position={Position.Right} className="!opacity-0" />
      <Handle id="left" type="source" position={Position.Left} className="!opacity-0" />
      <Handle id="right" type="source" position={Position.Right} className="!opacity-0" />

      <button
        type="button"
        onClick={data.onSelect}
        className="nodrag nopan text-left min-w-0 flex-1"
      >
        <div className="text-xs font-semibold text-navy-900 dark:text-slate-100 truncate">
          {data.label}
        </div>
        <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
          {data.count} {data.count === 1 ? 'skill' : 'skills'}
        </div>
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          data.onToggle?.();
        }}
        aria-label={data.isExpanded ? `Collapse ${data.label}` : `Expand ${data.label}`}
        className="nodrag nopan p-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-400 shrink-0"
      >
        {data.isExpanded ? (
          <ChevronDown className="w-3 h-3" />
        ) : (
          <ChevronRight className="w-3 h-3" />
        )}
      </button>
    </div>
  );
}

/**
 * Individual Skill / Project / Goal / Education / Hobby Leaf Node
 */
export function LeafNode({ data }) {
  const meta = STATUS_META[data.status] || { dot: 'bg-slate-400' };

  return (
    <button
      type="button"
      onClick={data.onSelect}
      className={`nodrag nopan select-none text-left px-3 py-1.5 rounded-lg border bg-white dark:bg-navy-900 shadow-subtle transition-all duration-150 flex items-center gap-2 w-[210px] ${
        data.dimmed ? 'opacity-20' : 'opacity-100'
      } ${
        data.isMatch
          ? 'ring-2 ring-teal-500 border-teal-500'
          : data.isSelected
          ? 'border-teal-600 dark:border-teal-400 ring-2 ring-teal-500/20'
          : 'border-slate-200 dark:border-slate-700/90 hover:border-teal-500 dark:hover:border-teal-500'
      }`}
    >
      <Handle id="left" type="target" position={Position.Left} className="!opacity-0" />
      <Handle id="right" type="target" position={Position.Right} className="!opacity-0" />
      <span className={`w-2 h-2 rounded-full shrink-0 ${meta.dot}`} aria-hidden="true" />
      <span className="text-[11px] font-medium text-navy-900 dark:text-slate-100 truncate">
        {data.label}
      </span>
    </button>
  );
}
