import { apiRequest } from './apiClient';

export function fetchHealth() {
  return apiRequest('/api/health');
}

export function fetchMetaOptions() {
  return apiRequest('/api/meta/options');
}

export function fetchStats() {
  return apiRequest('/api/meta/stats');
}

export function fetchOpportunities(filters = {}) {
  const params = new URLSearchParams();
  if (filters.type && filters.type !== 'All') params.set('type', filters.type);
  if (filters.workMode && filters.workMode !== 'All') params.set('workMode', filters.workMode);
  if (filters.domain && filters.domain !== 'All') params.set('domain', filters.domain);
  if (filters.batch && filters.batch !== 'All') params.set('batch', filters.batch);
  if (filters.search?.trim()) params.set('search', filters.search.trim());
  if (filters.sort) params.set('sort', filters.sort);
  if (filters.verifiedOnly) params.set('verifiedOnly', 'true');
  if (filters.hideExpired) params.set('hideExpired', 'true');
  if (filters.closingSoon) params.set('closingSoon', 'true');

  const query = params.toString();
  return apiRequest(`/api/opportunities${query ? `?${query}` : ''}`);
}

export function createOpportunity(payload) {
  return apiRequest('/api/opportunities', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateOpportunity(id, payload) {
  return apiRequest(`/api/opportunities/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deleteOpportunity(id) {
  return apiRequest(`/api/opportunities/${id}`, {
    method: 'DELETE',
  });
}

export function voteHelpful(id) {
  return apiRequest(`/api/opportunities/${id}/helpful`, {
    method: 'PATCH',
  });
}
