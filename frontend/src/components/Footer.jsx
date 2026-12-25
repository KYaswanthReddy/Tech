export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} <strong>NextRole</strong> · Curated Jobs &amp; Internships Hub
        </span>
        <div className="footer-links">
          <span>
            Shortcuts: <span className="kbd">/</span> Search · <span className="kbd">n</span> Share ·{' '}
            <span className="kbd">Esc</span> Close
          </span>
          <a href="https://github.com/KYaswanthReddy/Tech" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
