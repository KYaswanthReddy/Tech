import { apiRequest } from './apiClient';

export function fetchTracks() {
  return apiRequest('/api/tracker');
}

export function saveTrack(opportunityId, payload) {
  return apiRequest(`/api/tracker/${opportunityId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function removeTrack(opportunityId) {
  return apiRequest(`/api/tracker/${opportunityId}`, {
    method: 'DELETE',
  });
}
