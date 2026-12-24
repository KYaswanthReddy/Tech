export const DEFAULT_FILTERS = {
  search: '',
  type: 'All',
  workMode: 'All',
  domain: 'All',
  batch: 'All',
  sort: 'newest',
  verifiedOnly: false,
  hideExpired: true,
  closingSoon: false,
};

export const OPPORTUNITY_TYPES = ['Internship', 'Full-Time', 'Contract', 'Fellowship'];
export const WORK_MODES = ['Remote', 'Hybrid', 'Onsite'];
export const DOMAINS = [
  'Software',
  'Frontend',
  'Backend',
  'Full-Stack',
  'AI / ML',
  'Data',
  'DevOps',
  'Design',
];
export const BATCH_OPTIONS = ['2025', '2026', '2027', '2028', 'Freshers', '1-2 Yrs'];
export const TRACKER_STAGES = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected'];
export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'deadline', label: 'Deadline Soon' },
  { value: 'compensation', label: 'Highest Paid' },
  { value: 'helpful', label: 'Most Helpful' },
];

export const QUICK_CHIPS = [
  { label: 'Internships', patch: { type: 'Internship' } },
  { label: 'Full-Time', patch: { type: 'Full-Time' } },
  { label: 'Remote', patch: { workMode: 'Remote' } },
  { label: '2027 Batch', patch: { batch: '2027' } },
  { label: '2026 Batch', patch: { batch: '2026' } },
  { label: 'AI / ML', patch: { domain: 'AI / ML' } },
  { label: 'Closing Soon', patch: { closingSoon: true } },
];

export function typeBadgeClass(type = '') {
  return String(type).toLowerCase().replace(/[^a-z0-9]+/g, '-');
}
