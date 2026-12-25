import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import {
  Compass,
  Expand,
  Info,
  ListTree,
  Minimize2,
  Network,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { STATUS_META } from '../data/skills';
import {
  BRANCH_META,
  buildFlowElements,
  buildIdentityTree,
  findMatchingPaths,
  getAllExpandableIds,
} from '../components/network/networkDataBuilder';
import {
  BranchNode,
  IdentityNode,
  LeafNode,
  SubcategoryNode,
} from '../components/network/SkillNodes';
import { NodeDetailPanel } from '../components/network/NodeDetailPanel';
import { MobileSkillTree } from '../components/network/MobileSkillTree';

const NODE_TYPES = {
  identityNode: IdentityNode,
  branchNode: BranchNode,
  subcategoryNode: SubcategoryNode,
  leafNode: LeafNode,
};

function SkillNetworkInner() {
  usePageTitle(
    'Interactive Skill Network',
    'Interactive digital identity map connecting technical skills, communication, business skills, projects, education, certificates, hobbies, and career goals.'
  );

  const { theme } = useTheme();
  const [searchParams] = useSearchParams();
  const { fitView, setCenter } = useReactFlow();

  const tree = useMemo(() => buildIdentityTree(), []);
  const allExpandableIds = useMemo(() => getAllExpandableIds(tree), [tree]);

  const [expandedIds, setExpandedIds] = useState(() => new Set(['branch-tech']));
  const [selectedNode, setSelectedNode] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showLegend, setShowLegend] = useState(false);
  const [viewMode, setViewMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'tree' : 'graph'
  );

  // Respect URL ?focus= parameter (e.g., from global search)
  useEffect(() => {
    const focus = searchParams.get('focus');
    if (focus) {
      setSearchQuery(focus);
      const { expandIds, firstMatchNode } = findMatchingPaths(tree, focus);
      if (expandIds.size > 0) {
        setExpandedIds(expandIds);
      }
      if (firstMatchNode) {
        setSelectedNode(firstMatchNode);
      }
      setTimeout(() => fitView({ padding: 0.22, duration: 400 }), 120);
    }
  }, [searchParams, tree, fitView]);

  // Update view gracefully if user resizes between desktop and small mobile
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 640 && viewMode === 'graph') {
        setViewMode('tree');
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [viewMode]);

  const handleToggleExpand = useCallback(
    (id) => {
      setExpandedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        return next;
      });
      setTimeout(() => fitView({ padding: 0.2, duration: 350 }), 90);
    },
    [fitView]
  );

  const handleExpandNode = useCallback(
    (id) => {
      setExpandedIds((prev) => {
        const next = new Set(prev);
        next.add(id);
        return next;
      });
      setTimeout(() => fitView({ padding: 0.18, duration: 350 }), 80);
    },
    [fitView]
  );

  const handleExpandAll = () => {
    setExpandedIds(new Set(allExpandableIds));
    setTimeout(() => fitView({ padding: 0.14, duration: 450 }), 120);
  };

  const handleCollapseAll = () => {
    setExpandedIds(new Set());
    setTimeout(() => fitView({ padding: 0.28, duration: 400 }), 80);
  };

  const handleResetView = () => {
    setSearchQuery('');
    setExpandedIds(new Set(['branch-tech']));
    setSelectedNode(null);
    setTimeout(() => fitView({ padding: 0.22, duration: 400 }), 80);
  };

  const handleReturnCenter = () => {
    setSelectedNode(tree);
    if (viewMode === 'graph') {
      setCenter(0, 0, { zoom: 0.95, duration: 450 });
    }
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    if (value.trim().length > 1) {
      const { expandIds } = findMatchingPaths(tree, value);
      if (expandIds.size > 0) {
        setExpandedIds(expandIds);
      }
    }
  };

  const { nodes, edges } = useMemo(
    () =>
      buildFlowElements({
        tree,
        expandedIds,
        searchQuery,
        selectedNodeId: selectedNode?.id,
        onToggleExpand: handleToggleExpand,
        onSelectNode: setSelectedNode,
      }),
    [tree, expandedIds, searchQuery, selectedNode?.id, handleToggleExpand]
  );

  const activeLegendStatuses = ['Learning', 'Beginner', 'Practicing', 'Planned', 'Interest', 'Completed'];

  return (
    <div className="relative h-[calc(100vh-4rem)] min-h-[580px] flex flex-col bg-slate-50 dark:bg-navy-950 overflow-hidden">
      {/* Control Toolbar */}
      <div className="relative z-20 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-navy-900/95 backdrop-blur-md px-3 sm:px-5 py-2.5">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2.5">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search skill, project, or goal..."
              aria-label="Search skill network"
              className="w-full pl-9 pr-8 py-1.5 rounded-lg text-xs sm:text-sm bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-navy-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 dark:focus:border-teal-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear network search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {viewMode === 'graph' && (
              <>
                <button
                  type="button"
                  onClick={handleExpandAll}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-950 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-500 transition-colors"
                >
                  <Expand className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Expand All</span>
                </button>
                <button
                  type="button"
                  onClick={handleCollapseAll}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-950 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-500 transition-colors"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Collapse</span>
                </button>
                <button
                  type="button"
                  onClick={handleReturnCenter}
                  title="Focus central identity node"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-950 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-500 transition-colors"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Identity</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetView}
                  title="Reset view"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-950 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-500 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Reset</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setShowLegend((prev) => !prev)}
              aria-expanded={showLegend}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                showLegend
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-950 text-slate-700 dark:text-slate-200 hover:border-teal-500'
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Legend</span>
            </button>

            {/* Graph / Tree Toggle */}
            <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-100 dark:bg-slate-800 p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('graph')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                  viewMode === 'graph'
                    ? 'bg-white dark:bg-navy-900 text-navy-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Network className="w-3.5 h-3.5" />
                <span>Map</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('tree')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                  viewMode === 'tree'
                    ? 'bg-white dark:bg-navy-900 text-navy-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <ListTree className="w-3.5 h-3.5" />
                <span>Tree</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="relative flex-1 overflow-hidden">
        {viewMode === 'graph' ? (
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={NODE_TYPES}
            nodeOrigin={[0.5, 0.5]}
            fitView
            fitViewOptions={{ padding: 0.2 }}
            minZoom={0.15}
            maxZoom={1.7}
            nodesDraggable={true}
            nodesConnectable={false}
            proOptions={{ hideAttribution: true }}
            className="bg-slate-50 dark:bg-navy-950"
          >
            <Background
              color={theme === 'dark' ? '#1e293b' : '#cbd5e1'}
              gap={24}
              size={1.2}
            />
            <Controls position="bottom-left" showInteractive={false} />
            <MiniMap
              position="bottom-right"
              pannable
              zoomable
              className="hidden xl:block"
              style={{ width: 150, height: 96 }}
              nodeColor={(n) => n.data?.color || '#0f172a'}
              maskColor={theme === 'dark' ? 'rgba(11, 17, 32, 0.72)' : 'rgba(241, 245, 249, 0.72)'}
            />
          </ReactFlow>
        ) : (
          <div className="h-full overflow-y-auto pb-24">
            <div className="max-w-3xl mx-auto px-4 pt-5 pb-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Structured expandable view optimised for mobile and keyboard navigation. Switch to{' '}
                <strong className="text-navy-900 dark:text-white">Map</strong> for the full pan-and-zoom network canvas.
              </p>
            </div>
            <MobileSkillTree
              tree={tree}
              searchQuery={searchQuery}
              onSelectNode={setSelectedNode}
            />
          </div>
        )}

        {/* Helpful subtle instruction pill */}
        {viewMode === 'graph' && !selectedNode && (
          <div className="hidden sm:flex absolute bottom-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-navy-900/90 border border-slate-200 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-300 shadow-subtle">
            <span>Click any chevron to expand branches</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span>Click any node to inspect details</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span>Scroll to zoom &amp; drag to pan</span>
          </div>
        )}

        {/* Floating Legend */}
        {showLegend && (
          <div className="absolute top-3 left-3 z-20 w-72 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-navy-900/95 backdrop-blur-md shadow-elevated p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-mono uppercase tracking-wider text-navy-900 dark:text-white font-semibold">
                Network Legend
              </h2>
              <button
                type="button"
                onClick={() => setShowLegend(false)}
                aria-label="Close legend"
                className="text-slate-400 hover:text-navy-900 dark:hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-2">
                Main Branches
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {BRANCH_META.map((b) => (
                  <div key={b.id} className="flex items-center gap-1.5 text-[11px] text-slate-700 dark:text-slate-300">
                    <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: b.color }} />
                    <span className="truncate">{b.shortLabel}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-2">
                Status Dots
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {activeLegendStatuses.map((status) => (
                  <div key={status} className="flex items-center gap-1.5 text-[11px] text-slate-700 dark:text-slate-300">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${STATUS_META[status]?.dot}`} />
                    <span>{status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Selected Node Side Detail Panel */}
        <NodeDetailPanel
          node={selectedNode}
          onClose={() => setSelectedNode(null)}
          onSelectChild={setSelectedNode}
          onExpandNode={handleExpandNode}
          onReturnCenter={handleReturnCenter}
        />
      </div>
    </div>
  );
}

export function SkillNetworkPage() {
  return (
    <ReactFlowProvider>
      <SkillNetworkInner />
    </ReactFlowProvider>
  );
}
