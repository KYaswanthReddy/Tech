import {
  BATCH_OPTIONS,
  DOMAINS,
  OPPORTUNITY_TYPES,
  SORT_OPTIONS,
  WORK_MODES,
} from '../utils/constants';

export default function FilterSidebar({
  filters,
  onFilterChange,
  onResetFilters,
  activeCount,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      {mobileOpen && <div className="backdrop" onClick={onCloseMobile} />}
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Filter opportunities">
        <div className="sidebar-head">
          <h3>
            Filters
            {activeCount > 0 && <span className="nav-tab-count mono">{activeCount}</span>}
          </h3>
          <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
            {activeCount > 0 && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={onResetFilters}>
                Reset
              </button>
            )}
            {mobileOpen && (
              <button type="button" className="icon-btn" onClick={onCloseMobile} aria-label="Close filters">
                ×
              </button>
            )}
          </div>
        </div>

        <div className="filter-group">
          <label className="filter-group-label" htmlFor="sort-select">
            Sort Order
          </label>
          <select
            id="sort-select"
            className="select"
            value={filters.sort}
            onChange={(e) => onFilterChange({ sort: e.target.value })}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <span className="filter-group-label">Role Type</span>
          <div className="pill-wrap">
            {['All', ...OPPORTUNITY_TYPES].map((type) => (
              <button
                key={type}
                type="button"
                className={`chip ${filters.type === type ? 'active' : ''}`}
                onClick={() => onFilterChange({ type })}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-group-label">Work Mode</span>
          <div className="pill-wrap">
            {['All', ...WORK_MODES].map((mode) => (
              <button
                key={mode}
                type="button"
                className={`chip ${filters.workMode === mode ? 'active' : ''}`}
                onClick={() => onFilterChange({ workMode: mode })}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label className="filter-group-label" htmlFor="domain-select">
            Domain / Track
          </label>
          <select
            id="domain-select"
            className="select"
            value={filters.domain}
            onChange={(e) => onFilterChange({ domain: e.target.value })}
          >
            <option value="All">All Domains</option>
            {DOMAINS.map((domain) => (
              <option key={domain} value={domain}>
                {domain}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <span className="filter-group-label">Eligible Batch / Exp</span>
          <div className="pill-wrap">
            {['All', ...BATCH_OPTIONS].map((batch) => (
              <button
                key={batch}
                type="button"
                className={`chip ${filters.batch === batch ? 'active' : ''}`}
                onClick={() => onFilterChange({ batch })}
              >
                {batch}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-group-label">Quality &amp; Deadlines</span>
          <div className="toggle-list">
            <label className="toggle-row">
              <span>Verified listings only</span>
              <input
                type="checkbox"
                checked={filters.verifiedOnly}
                onChange={(e) => onFilterChange({ verifiedOnly: e.target.checked })}
              />
            </label>
            <label className="toggle-row">
              <span>Hide expired roles</span>
              <input
                type="checkbox"
                checked={filters.hideExpired}
                onChange={(e) => onFilterChange({ hideExpired: e.target.checked })}
              />
            </label>
            <label className="toggle-row">
              <span>Closing in 7 days</span>
              <input
                type="checkbox"
                checked={filters.closingSoon}
                onChange={(e) => onFilterChange({ closingSoon: e.target.checked })}
              />
            </label>
          </div>
        </div>
      </aside>
    </>
  );
}
