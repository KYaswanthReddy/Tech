export function formatRelativeDate(iso) {
  if (!iso) return 'Recently';
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDeadlineMeta(deadline) {
  if (!deadline) {
    return { label: 'Rolling', tone: 'neutral', expired: false };
  }
  const target = new Date(deadline);
  const endOfDay = new Date(target);
  endOfDay.setHours(23, 59, 59, 999);
  const diffMs = endOfDay.getTime() - Date.now();
  const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (diffMs < 0) {
    return { label: 'Closed', tone: 'expired', expired: true };
  }
  if (days <= 1) {
    return { label: 'Closes today', tone: 'urgent', expired: false };
  }
  if (days <= 5) {
    return { label: `${days}d left`, tone: 'urgent', expired: false };
  }
  if (days <= 10) {
    return { label: `${days}d left`, tone: 'soon', expired: false };
  }
  return {
    label: target.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
    tone: 'neutral',
    expired: false,
  };
}

export function formatDateInputValue(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function safeExternalUrl(raw = '') {
  try {
    const parsed = new URL(String(raw).trim());
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
  } catch {
    // invalid URL falls through safely
  }
  return '#';
}
