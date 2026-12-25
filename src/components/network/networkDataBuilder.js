import {
  technicalSkillGroups,
  softSkills,
  businessSkills,
  careerGoals,
} from '../../data/skills';
import { projects } from '../../data/projects';
import { education } from '../../data/education';
import { certificates } from '../../data/certificates';
import { achievements } from '../../data/achievements';
import { hobbies } from '../../data/hobbies';
import { profile } from '../../data/profile';

/**
 * Branch visual metadata — restrained engineering palette (deep navy, slate, teal, muted blue).
 */
export const BRANCH_META = [
  {
    id: 'branch-tech',
    label: 'Technical Skills',
    shortLabel: 'Technical',
    icon: 'Cpu',
    color: '#0f766e', // muted teal
    badgeBg: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800',
    description:
      'Programming languages, analog & digital electronics, embedded systems, engineering tools, and emerging technologies.',
    route: '/skills?tab=technical',
    routeLabel: 'Open Technical Skills',
    angleDeg: -135,
  },
  {
    id: 'branch-comm',
    label: 'Communication Skills',
    shortLabel: 'Communication',
    icon: 'MessageSquare',
    color: '#1d4ed8', // muted blue
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
    description:
      'Spoken English, public speaking, technical writing, teamwork, leadership, and professional communication.',
    route: '/skills?tab=soft',
    routeLabel: 'Open Soft Skills',
    angleDeg: -90,
  },
  {
    id: 'branch-biz',
    label: 'Business Skills',
    shortLabel: 'Business',
    icon: 'Briefcase',
    color: '#334155', // slate navy
    badgeBg: 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    description:
      'Sales, marketing, financial literacy, banking basics, negotiation, entrepreneurship, and personal branding.',
    route: '/skills?tab=business',
    routeLabel: 'Open Business Skills',
    angleDeg: -45,
  },
  {
    id: 'branch-projects',
    label: 'Projects',
    shortLabel: 'Projects',
    icon: 'FolderGit2',
    color: '#0369a1', // muted steel blue
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
    description:
      'Authentic documentation of concepts, academic exercises, and ongoing embedded/software explorations.',
    route: '/projects',
    routeLabel: 'View All Projects',
    angleDeg: 0,
  },
  {
    id: 'branch-goals',
    label: 'Career Goals',
    shortLabel: 'Career Goals',
    icon: 'Target',
    color: '#4338ca', // muted indigo
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
    description:
      'Target engineering roles, technical internship goals, GATE ECE preparation, and long-term career directions.',
    route: '/roadmap',
    routeLabel: 'View Career Roadmap',
    angleDeg: 45,
  },
  {
    id: 'branch-hobbies',
    label: 'Hobbies & Interests',
    shortLabel: 'Hobbies',
    icon: 'Sparkles',
    color: '#0f766e',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    description:
      'Curiosity, reading, fitness, communication practice, and exploring tools outside coursework.',
    route: '/hobbies',
    routeLabel: 'View Hobbies',
    angleDeg: 90,
  },
  {
    id: 'branch-certs',
    label: 'Certificates & Achievements',
    shortLabel: 'Certificates',
    icon: 'Award',
    color: '#b45309', // restrained amber
    badgeBg: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
    description:
      'Verified certificates, workshops, technical competitions, and achievements. No fabricated records are displayed.',
    route: '/certificates',
    routeLabel: 'Open Certificates',
    angleDeg: 135,
  },
  {
    id: 'branch-education',
    label: 'Education',
    shortLabel: 'Education',
    icon: 'GraduationCap',
    color: '#0f172a', // deep navy
    badgeBg: 'bg-navy-50 text-navy-800 border-navy-200 dark:bg-navy-900 dark:text-slate-200 dark:border-slate-700',
    description:
      'Academic progression across Electronics & Communication Engineering, Higher Secondary (PCMB), and Class 10.',
    route: '/education',
    routeLabel: 'View Education Timeline',
    angleDeg: 180,
  },
];

/**
 * Builds the complete hierarchical tree structure from editable data modules.
 * Used identically by BOTH the React Flow graph canvas AND the mobile Tree View.
 */
export function buildIdentityTree() {
  const certChildren = [
    ...certificates.map((c) => ({
      id: `cert-${c.id}`,
      label: c.title,
      status: 'Completed',
      category: 'Certificate',
      description: `${c.issuer} • ${c.date}. ${c.description || ''}`,
      route: '/certificates',
      routeLabel: 'View Certificate',
    })),
    ...achievements.map((a) => ({
      id: `ach-${a.id}`,
      label: a.title,
      status: 'Completed',
      category: 'Achievement',
      description: `${a.organization} • ${a.date}. ${a.description || ''}`,
      route: '/achievements',
      routeLabel: 'View Achievement',
    })),
  ];

  if (certChildren.length === 0) {
    certChildren.push({
      id: 'certs-empty-placeholder',
      label: 'Ready for Verified Records',
      status: 'Planned',
      category: 'Placeholder',
      description:
        'No fake certificates or achievements are shown. Add verified entries in src/data/certificates.js or src/data/achievements.js to populate this branch automatically.',
      route: '/certificates',
      routeLabel: 'Go to Certificates Section',
    });
  }

  const branchChildrenMap = {
    'branch-tech': technicalSkillGroups.map((group) => ({
      id: `sub-${group.id}`,
      label: group.title,
      category: 'Technical Subcategory',
      description: group.description,
      route: '/skills?tab=technical',
      routeLabel: 'View Technical Skills',
      children: group.items.map((item) => ({
        id: `leaf-tech-${item.id}`,
        label: item.name,
        status: item.status,
        category: group.title,
        description: item.description,
        route: '/skills?tab=technical',
        routeLabel: 'Open Technical Skills',
      })),
    })),
    'branch-comm': softSkills.map((item) => ({
      id: `leaf-comm-${item.id}`,
      label: item.name,
      status: item.status,
      category: 'Communication & Soft Skills',
      description: item.description,
      route: '/skills?tab=soft',
      routeLabel: 'Open Soft Skills',
    })),
    'branch-biz': businessSkills.map((item) => ({
      id: `leaf-biz-${item.id}`,
      label: item.name,
      status: item.status,
      category: 'Business & Professional Skills',
      description: item.description,
      route: '/skills?tab=business',
      routeLabel: 'Open Business Skills',
    })),
    'branch-projects': projects.map((proj) => ({
      id: `leaf-proj-${proj.id}`,
      label: proj.title.split('—')[0].trim(),
      fullLabel: proj.title,
      status: proj.status,
      category: `Project • ${proj.category}`,
      description: proj.shortDescription,
      route: `/projects/${proj.slug}`,
      routeLabel: 'Open Project Details',
    })),
    'branch-education': education.map((ed) => ({
      id: `leaf-edu-${ed.id}`,
      label: ed.level,
      status: ed.status,
      category: ed.highlightLabel ? `${ed.highlightLabel}: ${ed.highlightValue}` : 'Education',
      description: `${ed.degree} — ${ed.branch}. ${ed.institution}.`,
      route: '/education',
      routeLabel: 'Open Education Timeline',
    })),
    'branch-certs': certChildren,
    'branch-hobbies': hobbies.map((h) => ({
      id: `leaf-hobby-${h.id}`,
      label: h.title,
      status: 'Interest',
      category: 'Hobbies & Interests',
      description: h.description,
      route: '/hobbies',
      routeLabel: 'Open Hobbies Section',
    })),
    'branch-goals': careerGoals.map((g) => ({
      id: `leaf-goal-${g.id}`,
      label: g.name,
      status: g.status,
      category: 'Career Goal',
      description: g.description,
      route: '/roadmap',
      routeLabel: 'View Career Roadmap',
    })),
  };

  return {
    id: 'identity',
    label: 'MY DIGITAL IDENTITY',
    subtitle: profile.isNamePlaceholder
      ? 'ECE Student • Second Year'
      : `${profile.fullName} • ECE`,
    category: 'Central Identity',
    description: profile.intro,
    route: '/about',
    routeLabel: 'About Me',
    children: BRANCH_META.map((meta) => ({
      ...meta,
      category: 'Main Branch',
      children: branchChildrenMap[meta.id] || [],
    })),
  };
}

/**
 * Generates mathematically non-overlapping React Flow nodes & edges using a
 * balanced Left / Right Mind-Map layout around `MY DIGITAL IDENTITY`.
 *
 * Because every branch computes its exact vertical bounding height from its
 * currently expanded children (and grandchildren), ZERO nodes overlap —
 * even when ALL 8 branches and all technical subcategories are expanded.
 */
export function buildFlowElements({
  tree,
  expandedIds,
  searchQuery,
  selectedNodeId,
  onToggleExpand,
  onSelectNode,
}) {
  const nodes = [];
  const edges = [];
  const q = searchQuery.trim().toLowerCase();

  const matchesSearch = (node) => {
    if (!q) return false;
    return (
      node.label.toLowerCase().includes(q) ||
      (node.fullLabel && node.fullLabel.toLowerCase().includes(q)) ||
      (node.description && node.description.toLowerCase().includes(q)) ||
      (node.category && node.category.toLowerCase().includes(q))
    );
  };

  const countDescendants = (node) => {
    if (!node.children || node.children.length === 0) return 0;
    return node.children.reduce((acc, child) => acc + 1 + countDescendants(child), 0);
  };

  // Layout spacing constants (in px)
  const LEAF_H = 44;
  const SUB_GAP = 22;
  const BRANCH_GAP = 38;
  const BRANCH_MIN_H = 82;
  const X_BRANCH = 330;
  const X_CHILD = 610;
  const X_LEAF = 885;

  // Measure the exact vertical space needed for a level-2 node
  const measureChildHeight = (child) => {
    const hasGrand = child.children && child.children.length > 0;
    if (hasGrand && expandedIds.has(child.id)) {
      return Math.max(58, child.children.length * LEAF_H);
    }
    return hasGrand ? 58 : LEAF_H;
  };

  // Measure the exact vertical space needed for a main branch
  const measureBranchHeight = (branch) => {
    if (!expandedIds.has(branch.id) || !branch.children?.length) {
      return BRANCH_MIN_H;
    }
    const isSubBranch = branch.children.some((c) => c.children && c.children.length > 0);
    if (isSubBranch) {
      const sum = branch.children.reduce((acc, c) => acc + measureChildHeight(c), 0);
      return Math.max(BRANCH_MIN_H, sum + (branch.children.length - 1) * SUB_GAP);
    }
    // Flat branch (Communication, Business, Projects, Education, Certs, Hobbies, Goals)
    return Math.max(BRANCH_MIN_H, branch.children.length * LEAF_H);
  };

  // Center identity node at origin (0, 0)
  nodes.push({
    id: tree.id,
    type: 'identityNode',
    position: { x: 0, y: 0 },
    data: {
      node: tree,
      label: tree.label,
      subtitle: tree.subtitle,
      monogram: profile.monogram,
      isSelected: selectedNodeId === tree.id,
      onSelect: () => onSelectNode(tree),
    },
    draggable: true,
  });

  // Partition 8 branches cleanly into Left (4) and Right (4) balanced sides
  const leftOrder = ['branch-tech', 'branch-education', 'branch-certs', 'branch-hobbies'];
  const rightOrder = ['branch-comm', 'branch-biz', 'branch-projects', 'branch-goals'];

  const byId = new Map(tree.children.map((b) => [b.id, b]));
  const leftBranches = leftOrder.map((id) => byId.get(id)).filter(Boolean);
  const rightBranches = rightOrder.map((id) => byId.get(id)).filter(Boolean);

  const layoutSide = (branches, side) => {
    const dir = side === 'right' ? 1 : -1;
    const heights = branches.map(measureBranchHeight);
    const totalH =
      heights.reduce((a, b) => a + b, 0) + Math.max(0, branches.length - 1) * BRANCH_GAP;

    let cursorY = -totalH / 2;

    branches.forEach((branch, idx) => {
      const bh = heights[idx];
      const by = cursorY + bh / 2;
      const bx = dir * X_BRANCH;
      const isExpanded = expandedIds.has(branch.id);
      const hasMatch =
        matchesSearch(branch) ||
        branch.children.some(
          (c) =>
            matchesSearch(c) ||
            (c.children && c.children.some((g) => matchesSearch(g)))
        );

      nodes.push({
        id: branch.id,
        type: 'branchNode',
        position: { x: bx, y: by },
        data: {
          node: branch,
          label: branch.label,
          icon: branch.icon,
          color: branch.color,
          side,
          count: branch.children.length,
          totalCount: countDescendants(branch),
          isExpanded,
          isSelected: selectedNodeId === branch.id,
          isMatch: q ? hasMatch : false,
          dimmed: q ? !hasMatch : false,
          onToggle: () => onToggleExpand(branch.id),
          onSelect: () => onSelectNode(branch),
        },
      });

      edges.push({
        id: `edge-root-${branch.id}`,
        source: tree.id,
        sourceHandle: side === 'right' ? 'right' : 'left',
        target: branch.id,
        targetHandle: side === 'right' ? 'left' : 'right',
        type: 'default',
        className: isExpanded || (q && hasMatch) ? 'skill-edge-animated' : '',
        style: {
          stroke: isExpanded || (q && hasMatch) ? branch.color : '#94a3b8',
          strokeWidth: isExpanded ? 2.2 : 1.5,
          opacity: q && !hasMatch ? 0.18 : isExpanded ? 0.9 : 0.6,
        },
      });

      if (isExpanded && branch.children?.length) {
        const isSubBranch = branch.children.some((c) => c.children && c.children.length > 0);
        const childHeights = branch.children.map(measureChildHeight);
        const gap = isSubBranch ? SUB_GAP : 0;
        const innerTotalH =
          childHeights.reduce((a, b) => a + b, 0) +
          Math.max(0, branch.children.length - 1) * gap;

        let childCursorY = by - innerTotalH / 2;

        branch.children.forEach((child, cIdx) => {
          const ch = childHeights[cIdx];
          const cy = childCursorY + ch / 2;
          const cx = dir * X_CHILD;
          const hasGrand = child.children && child.children.length > 0;
          const childExpanded = hasGrand && expandedIds.has(child.id);
          const childGroupMatch =
            matchesSearch(child) ||
            (hasGrand && child.children.some((g) => matchesSearch(g)));

          nodes.push({
            id: child.id,
            type: hasGrand ? 'subcategoryNode' : 'leafNode',
            position: { x: cx, y: cy },
            data: {
              node: { ...child, parentColor: branch.color, parentLabel: branch.label },
              label: child.label,
              status: child.status,
              color: branch.color,
              side,
              count: hasGrand ? child.children.length : 0,
              isExpanded: childExpanded,
              isSelected: selectedNodeId === child.id,
              isMatch: q ? childGroupMatch : false,
              dimmed: q ? !childGroupMatch : false,
              onToggle: hasGrand ? () => onToggleExpand(child.id) : undefined,
              onSelect: () =>
                onSelectNode({
                  ...child,
                  parentColor: branch.color,
                  parentLabel: branch.label,
                }),
            },
          });

          edges.push({
            id: `edge-${branch.id}-${child.id}`,
            source: branch.id,
            sourceHandle: side === 'right' ? 'right' : 'left',
            target: child.id,
            targetHandle: side === 'right' ? 'left' : 'right',
            type: 'default',
            className: childExpanded || (q && childGroupMatch) ? 'skill-edge-animated' : '',
            style: {
              stroke: branch.color,
              strokeWidth: childExpanded ? 1.8 : 1.25,
              opacity: q && !childGroupMatch ? 0.14 : 0.7,
            },
          });

          if (childExpanded && hasGrand) {
            const gTotalH = child.children.length * LEAF_H;
            let leafCursorY = cy - gTotalH / 2;

            child.children.forEach((leaf) => {
              const ly = leafCursorY + LEAF_H / 2;
              const lx = dir * X_LEAF;
              const leafMatch = matchesSearch(leaf);

              nodes.push({
                id: leaf.id,
                type: 'leafNode',
                position: { x: lx, y: ly },
                data: {
                  node: {
                    ...leaf,
                    parentColor: branch.color,
                    parentLabel: `${branch.label} / ${child.label}`,
                  },
                  label: leaf.label,
                  status: leaf.status,
                  color: branch.color,
                  side,
                  isSelected: selectedNodeId === leaf.id,
                  isMatch: q ? leafMatch : false,
                  dimmed: q ? !leafMatch : false,
                  onSelect: () =>
                    onSelectNode({
                      ...leaf,
                      parentColor: branch.color,
                      parentLabel: `${branch.label} / ${child.label}`,
                    }),
                },
              });

              edges.push({
                id: `edge-${child.id}-${leaf.id}`,
                source: child.id,
                sourceHandle: side === 'right' ? 'right' : 'left',
                target: leaf.id,
                targetHandle: side === 'right' ? 'left' : 'right',
                type: 'default',
                style: {
                  stroke: branch.color,
                  strokeWidth: 1.1,
                  opacity: q && !leafMatch ? 0.12 : 0.55,
                },
              });

              leafCursorY += LEAF_H;
            });
          }

          childCursorY += ch + gap;
        });
      }

      cursorY += bh + BRANCH_GAP;
    });
  };

  layoutSide(leftBranches, 'left');
  layoutSide(rightBranches, 'right');

  return { nodes, edges };
}

/**
 * Returns every expandable ID (all 8 main branches + all technical subcategories).
 */
export function getAllExpandableIds(tree) {
  const ids = [];
  for (const branch of tree.children) {
    ids.push(branch.id);
    if (branch.children) {
      for (const child of branch.children) {
        if (child.children && child.children.length > 0) {
          ids.push(child.id);
        }
      }
    }
  }
  return ids;
}

/**
 * Finds ancestor branch/subcategory IDs and matching node for auto-expanding search or ?focus= param.
 */
export function findMatchingPaths(tree, query) {
  const q = query.trim().toLowerCase();
  const expandIds = new Set();
  let firstMatchNode = null;

  if (!q) return { expandIds, firstMatchNode };

  for (const branch of tree.children) {
    const branchMatches = branch.label.toLowerCase().includes(q);
    if (branchMatches && !firstMatchNode) firstMatchNode = branch;

    for (const child of branch.children || []) {
      const childMatches =
        child.label.toLowerCase().includes(q) ||
        (child.fullLabel && child.fullLabel.toLowerCase().includes(q));

      if (childMatches) {
        expandIds.add(branch.id);
        if (!firstMatchNode) {
          firstMatchNode = { ...child, parentColor: branch.color, parentLabel: branch.label };
        }
      }

      if (child.children) {
        for (const leaf of child.children) {
          if (leaf.label.toLowerCase().includes(q)) {
            expandIds.add(branch.id);
            expandIds.add(child.id);
            if (!firstMatchNode) {
              firstMatchNode = {
                ...leaf,
                parentColor: branch.color,
                parentLabel: `${branch.label} / ${child.label}`,
              };
            }
          }
        }
      }
    }
  }

  return { expandIds, firstMatchNode };
}
