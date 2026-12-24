export default function Navbar({
  activeTab,
  onTabChange,
  trackedCount,
  health,
  theme,
  onToggleTheme,
  onOpenComposer,
}) {
  const isMongo = health?.database?.engine === 'mongodb';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="#top"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            onTabChange('explore');
          }}
        >
          <span className="brand-mark" aria-hidden="true">NR</span>
          <span>
            NextRole
            <span className="brand-sub">Jobs &amp; Internships</span>
          </span>
        </a>

        <nav className="nav-tabs" aria-label="Primary navigation">
          <button
            type="button"
            className={`nav-tab ${activeTab === 'explore' ? 'active' : ''}`}
            onClick={() => onTabChange('explore')}
          >
            Explore
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === 'tracker' ? 'active' : ''}`}
            onClick={() => onTabChange('tracker')}
          >
            Tracker
            <span className="nav-tab-count mono">{trackedCount}</span>
          </button>
        </nav>

        <div className="nav-actions">
          <span
            className="db-pill"
            title={
              isMongo
                ? `Connected to MongoDB (${health.database.databaseName})`
                : 'Using persistent local JSON store (configure MONGO_URI for MongoDB)'
            }
          >
            <span className={`db-dot ${isMongo ? 'live' : ''}`} />
            {health ? (isMongo ? 'MongoDB' : 'Local DB') : 'Syncing'}
          </span>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '☾' : '☀'}
          </button>

          <button type="button" className="btn btn-primary" onClick={onOpenComposer}>
            + Share Role
          </button>
        </div>
      </div>
    </header>
  );
}
