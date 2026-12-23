export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          © {year} <strong>TechLog</strong> · Built with MongoDB, Express, React &amp; Node.js
        </span>
        <a
          className="reader-link"
          href="https://github.com/KYaswanthReddy/Tech"
          target="_blank"
          rel="noreferrer"
        >
          github.com/KYaswanthReddy/Tech ↗
        </a>
      </div>
    </footer>
  );
}
