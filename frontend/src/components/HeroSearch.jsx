import { QUICK_CHIPS } from '../utils/constants';
import StatsStrip from './StatsStrip';

export default function HeroSearch({
  searchInputRef,
  filters,
  onFilterChange,
  onResetFilters,
  stats,
  loading,
}) {
  const isChipActive = (patch) =>
    Object.entries(patch).every(([key, value]) => filters[key] === value);

  const toggleChip = (patch) => {
    if (isChipActive(patch)) {
      const resetPatch = Object.keys(patch).reduce((acc, key) => {
        acc[key] = typeof patch[key] === 'boolean' ? false : 'All';
        return acc;
      }, {});
      onFilterChange(resetPatch);
    } else {
      onFilterChange(patch);
    }
  };

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-top">
          <span className="hero-eyebrow">Community-Curated · Updated Daily</span>
          <h1>Find &amp; share verified jobs and internships.</h1>
          <p className="hero-subtitle">
            One organized workspace for campus drives, summer internships, remote roles,
            and full-time openings — complete with deadlines, compensation, and your
            personal application tracker.
          </p>
        </div>

        <div className="search-shell" role="search">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input
            ref={searchInputRef}
            type="search"
            value={filters.search}
            onChange={(e) => onFilterChange({ search: e.target.value })}
            placeholder="Search roles, companies, skills, cities, or batch (e.g., Stripe, React, 2027)..."
            aria-label="Search jobs and internships"
          />
          {filters.search ? (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onFilterChange({ search: '' })}
            >
              Clear
            </button>
          ) : (
            <span className="kbd" aria-hidden="true">/</span>
          )}
        </div>

        <div className="quick-chips">
          <span className="quick-label">Quick filters:</span>
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip.label}
              type="button"
              className={`chip ${isChipActive(chip.patch) ? 'active' : ''}`}
              onClick={() => toggleChip(chip.patch)}
            >
              {chip.label}
            </button>
          ))}
          {(filters.type !== 'All' ||
            filters.workMode !== 'All' ||
            filters.domain !== 'All' ||
            filters.batch !== 'All' ||
            filters.closingSoon ||
            filters.verifiedOnly ||
            !filters.hideExpired ||
            filters.search) && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={onResetFilters}>
              Reset all
            </button>
          )}
        </div>

        <StatsStrip stats={stats} loading={loading} />
      </div>
    </section>
  );
}
