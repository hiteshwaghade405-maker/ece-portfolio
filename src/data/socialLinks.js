/**
 * ============================================================================
 * EDITABLE SOCIAL & PROFESSIONAL PROFILES
 * ============================================================================
 * IMPORTANT: Only accounts with a real `url` and `enabled: true` will be
 * rendered as clickable profile links. Never leave fabricated URLs or stats.
 *
 * HOW TO ACTIVATE A LINK:
 * 1. Paste your exact profile URL in `url`.
 * 2. Add your real username/handle in `handle`.
 * 3. Change `enabled` to `true`.
 */

export const socialLinks = [
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handle: '',
    url: '',
    description: 'Professional networking, academic updates, and engineering connections.',
    enabled: false,
  },
  {
    id: 'github',
    platform: 'GitHub',
    handle: '',
    url: '',
    description: 'Source code repositories, embedded firmware, VHDL modules, and projects.',
    enabled: false,
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    handle: '',
    url: '',
    description: 'Data structures, algorithms, and coding problem-solving practice.',
    enabled: false,
  },
  {
    id: 'hackerrank',
    platform: 'HackerRank',
    handle: '',
    url: '',
    description: 'Programming fundamentals, C/Python practice, and technical assessments.',
    enabled: false,
  },
  {
    id: 'kaggle',
    platform: 'Kaggle',
    handle: '',
    url: '',
    description: 'Datasets, notebooks, and introductory AI/ML exploration.',
    enabled: false,
  },
  {
    id: 'google-dev',
    platform: 'Google Developer Profile',
    handle: '',
    url: '',
    description: 'Developer community learning pathways and documentation badges.',
    enabled: false,
  },
];

// Helper used across components to only show active, verified links
export const getActiveSocialLinks = () =>
  socialLinks.filter((item) => item.enabled && item.url && item.url.trim().length > 0);
