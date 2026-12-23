export const CATEGORIES = [
  'All',
  'Web Dev',
  'AI & ML',
  'Cloud',
  'Open Source',
  'Tools',
  'Career',
];

async function request(path, options = {}) {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }

  return res.json();
}

export function fetchHealth() {
  return request('/api/health');
}

export function fetchStats() {
  return request('/api/posts/meta/stats');
}

export function fetchPosts({ category = 'All', search = '', sort = 'latest' } = {}) {
  const params = new URLSearchParams();
  if (category && category !== 'All') params.set('category', category);
  if (search.trim()) params.set('search', search.trim());
  if (sort) params.set('sort', sort);
  const qs = params.toString();
  return request(`/api/posts${qs ? `?${qs}` : ''}`);
}

export function createPost(payload) {
  return request('/api/posts', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updatePost(id, payload) {
  return request(`/api/posts/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deletePost(id) {
  return request(`/api/posts/${id}`, {
    method: 'DELETE',
  });
}

export function likePost(id) {
  return request(`/api/posts/${id}/like`, {
    method: 'PATCH',
  });
}

export function formatRelativeDate(isoString) {
  const date = new Date(isoString);
  const diffMs = Date.now() - date.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
