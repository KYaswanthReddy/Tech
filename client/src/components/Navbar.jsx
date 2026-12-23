export default function Navbar({ health, onOpenComposer }) {
  const isMongo = health?.storage === 'mongodb';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          <span className="brand-mark mono">&lt;/&gt;</span>
          <span>TechLog</span>
        </a>

        <div className="nav-actions">
          <span className="status-pill" title="Active backend storage engine">
            <span className={`status-dot ${isMongo ? 'connected' : ''}`} />
            <span>{health ? (isMongo ? 'MongoDB Connected' : 'Local Store Active') : 'Connecting...'}</span>
          </span>
          <button type="button" className="btn btn-primary" onClick={onOpenComposer}>
            + Post Update
          </button>
        </div>
      </div>
    </header>
  );
}
