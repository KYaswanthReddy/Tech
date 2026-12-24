export default function ActiveFilters({ filters, onFilterChange, onResetFilters }) {
  const pills = [];

  if (filters.type !== 'All') {
    pills.push({ key: 'type', label: `Type: ${filters.type}`, reset: { type: 'All' } });
  }
  if (filters.workMode !== 'All') {
    pills.push({ key: 'workMode', label: `Mode: ${filters.workMode}`, reset: { workMode: 'All' } });
  }
  if (filters.domain !== 'All') {
    pills.push({ key: 'domain', label: `Domain: ${filters.domain}`, reset: { domain: 'All' } });
  }
  if (filters.batch !== 'All') {
    pills.push({ key: 'batch', label: `Batch: ${filters.batch}`, reset: { batch: 'All' } });
  }
  if (filters.verifiedOnly) {
    pills.push({ key: 'verified', label: 'Verified Only', reset: { verifiedOnly: false } });
  }
  if (filters.closingSoon) {
    pills.push({ key: 'closingSoon', label: 'Closing ≤ 7d', reset: { closingSoon: false } });
  }
  if (!filters.hideExpired) {
    pills.push({ key: 'expired', label: 'Including Expired', reset: { hideExpired: true } });
  }
  if (filters.search.trim()) {
    pills.push({
      key: 'search',
      label: `Search: "${filters.search.trim()}"`,
      reset: { search: '' },
    });
  }

  if (pills.length === 0) return null;

  return (
    <div className="active-filters" aria-label="Active filters">
      {pills.map((pill) => (
        <span key={pill.key} className="filter-tag">
          {pill.label}
          <button
            type="button"
            aria-label={`Remove ${pill.label}`}
            onClick={() => onFilterChange(pill.reset)}
          >
            ×
          </button>
        </span>
      ))}
      <button type="button" className="btn btn-ghost btn-sm" onClick={onResetFilters}>
        Clear all
      </button>
    </div>
  );
}
