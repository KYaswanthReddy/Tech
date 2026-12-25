export function normalizeStringList(raw, { max = 10, splitNewlines = false } = {}) {
  const source = Array.isArray(raw)
    ? raw
    : typeof raw === 'string'
      ? raw.split(splitNewlines ? /\r?\n/ : /[,;\n]/)
      : [];

  return [...new Set(source.map((item) => String(item).trim()).filter(Boolean))].slice(0, max);
}

export function normalizeDeadline(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export function parseCompensationValue(label = '', explicitValue) {
  if (typeof explicitValue === 'number' && Number.isFinite(explicitValue) && explicitValue >= 0) {
    return explicitValue;
  }

  const normalized = String(label).replace(/,/g, '').toLowerCase();
  const numbers = normalized.match(/\d+(\.\d+)?/g)?.map(Number) || [];
  if (numbers.length === 0) return 0;

  const base = numbers.length >= 2 ? (numbers[0] + numbers[1]) / 2 : numbers[0];
  const hasK = /\d\s*k\b/.test(normalized);
  const isMonthly = /\/\s*mo(nth)?\b|\bper\s+month\b/.test(normalized);
  const isHourly = /\/\s*h(r|our)\b|\bper\s+hour\b/.test(normalized);
  const isUsd = normalized.includes('$') || /\busd\b/.test(normalized);
  const fx = isUsd ? 83 : 1;

  if (normalized.includes('lpa')) return Math.round(base * 100000);
  if (isMonthly) {
    const monthly = hasK ? base * 1000 : base;
    return Math.round(monthly * 12 * fx);
  }
  if (isHourly) return Math.round(base * 2080 * fx);
  if (hasK) return Math.round(base * 1000 * fx);
  return Math.round(base * fx);
}

export function isExpired(deadline) {
  if (!deadline) return false;
  const endOfDay = new Date(deadline);
  endOfDay.setHours(23, 59, 59, 999);
  return endOfDay.getTime() < Date.now();
}

export function isClosingWithinDays(deadline, days = 7) {
  if (!deadline) return false;
  const target = new Date(deadline);
  target.setHours(23, 59, 59, 999);
  const diffMs = target.getTime() - Date.now();
  return diffMs >= 0 && diffMs <= days * 24 * 60 * 60 * 1000;
}

export function filterClosingSoon(opportunities = [], days = 7) {
  return opportunities.filter((item) => isClosingWithinDays(item.deadline, days));
}

export function escapeRegex(value = '') {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function buildOpportunityPayload(input = {}) {
  const compensationLabel = input.compensationLabel?.trim() || 'Disclosed during process';

  return {
    title: input.title?.trim() || '',
    company: input.company?.trim() || '',
    type: input.type || 'Internship',
    workMode: input.workMode || 'Hybrid',
    domain: input.domain || 'Software',
    location: input.location?.trim() || '',
    compensationLabel,
    compensationValue: parseCompensationValue(compensationLabel, input.compensationValue),
    currency: input.currency || 'INR',
    batches: normalizeStringList(input.batches, { max: 6 }),
    deadline: normalizeDeadline(input.deadline),
    applyUrl: input.applyUrl?.trim() || '',
    sourceNote: input.sourceNote?.trim() || '',
    summary: input.summary?.trim() || '',
    responsibilities: normalizeStringList(input.responsibilities, { max: 8, splitNewlines: true }),
    requirements: normalizeStringList(input.requirements, { max: 8, splitNewlines: true }),
    perks: normalizeStringList(input.perks, { max: 6 }),
    tags: normalizeStringList(input.tags, { max: 8 }),
    verified: Boolean(input.verified),
    featured: Boolean(input.featured),
    sharedBy: input.sharedBy?.trim() || 'K Yaswanth Reddy',
  };
}

export function computeStats(opportunities = [], tracks = []) {
  const active = opportunities.filter((item) => !isExpired(item.deadline));
  const internships = active.filter((item) => item.type === 'Internship').length;
  const fullTime = active.filter((item) => item.type === 'Full-Time').length;
  const remoteCount = active.filter((item) => item.workMode === 'Remote').length;
  const closingSoon = active.filter((item) => isClosingWithinDays(item.deadline, 7)).length;
  const verifiedCount = active.filter((item) => item.verified).length;
  const stageCounts = tracks.reduce((acc, track) => {
    acc[track.stage] = (acc[track.stage] || 0) + 1;
    return acc;
  }, {});

  return {
    totalOpportunities: opportunities.length,
    openRoles: active.length,
    internships,
    fullTime,
    remoteCount,
    closingSoon,
    verifiedCount,
    trackedCount: tracks.length,
    stageCounts,
  };
}
