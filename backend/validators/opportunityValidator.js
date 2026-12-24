import {
  CURRENCIES,
  DOMAINS,
  OPPORTUNITY_TYPES,
  SORT_OPTIONS,
  TRACKER_STAGES,
  WORK_MODES,
} from '../../database/index.js';

export function isValidHttpUrl(value = '') {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateOpportunityInput(payload = {}, { partial = false } = {}) {
  const errors = [];

  if (!partial || payload.title !== undefined) {
    if (!String(payload.title || '').trim()) {
      errors.push('Role title is required.');
    }
  }
  if (!partial || payload.company !== undefined) {
    if (!String(payload.company || '').trim()) {
      errors.push('Company name is required.');
    }
  }
  if (!partial || payload.location !== undefined) {
    if (!String(payload.location || '').trim()) {
      errors.push('Location is required.');
    }
  }
  if (!partial || payload.summary !== undefined) {
    if (!String(payload.summary || '').trim()) {
      errors.push('Summary is required.');
    }
  }
  if (!partial || payload.applyUrl !== undefined) {
    const url = String(payload.applyUrl || '').trim();
    if (!url || !isValidHttpUrl(url)) {
      errors.push('A valid http(s) application URL is required.');
    }
  }
  if (payload.type !== undefined && !OPPORTUNITY_TYPES.includes(payload.type)) {
    errors.push(`Type must be one of: ${OPPORTUNITY_TYPES.join(', ')}.`);
  }
  if (payload.workMode !== undefined && !WORK_MODES.includes(payload.workMode)) {
    errors.push(`Work mode must be one of: ${WORK_MODES.join(', ')}.`);
  }
  if (payload.domain !== undefined && !DOMAINS.includes(payload.domain)) {
    errors.push(`Domain must be one of: ${DOMAINS.join(', ')}.`);
  }
  if (payload.currency !== undefined && !CURRENCIES.includes(payload.currency)) {
    errors.push(`Currency must be one of: ${CURRENCIES.join(', ')}.`);
  }
  if (payload.deadline !== undefined && payload.deadline !== null && payload.deadline !== '') {
    const parsed = new Date(payload.deadline);
    if (Number.isNaN(parsed.getTime())) {
      errors.push('Deadline must be a valid date.');
    }
  }

  return errors;
}

export function validateOpportunityQuery(query = {}) {
  const toBool = (val) => val === 'true' || val === '1' || val === true;
  const sort = SORT_OPTIONS.includes(query.sort) ? query.sort : 'newest';

  return {
    type: query.type || 'All',
    workMode: query.workMode || 'All',
    domain: query.domain || 'All',
    batch: query.batch || 'All',
    search: typeof query.search === 'string' ? query.search : '',
    sort,
    verifiedOnly: toBool(query.verifiedOnly),
    hideExpired: toBool(query.hideExpired),
    closingSoon: toBool(query.closingSoon),
  };
}

export function validateTrackInput(payload = {}) {
  const errors = [];
  if (payload.stage !== undefined && !TRACKER_STAGES.includes(payload.stage)) {
    errors.push(`Stage must be one of: ${TRACKER_STAGES.join(', ')}.`);
  }
  if (payload.notes !== undefined && typeof payload.notes !== 'string') {
    errors.push('Notes must be text.');
  }
  return errors;
}
