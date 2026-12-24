export default function StatsStrip({ stats, loading }) {
  const placeholder = loading ? '—' : 0;
  const items = [
    {
      label: 'Open Opportunities',
      value: stats?.openRoles ?? placeholder,
      hint: stats?.closingSoon ? `${stats.closingSoon} closing soon` : 'Active',
      tone: stats?.closingSoon ? 'amber' : 'neutral',
    },
    {
      label: 'Internships',
      value: stats?.internships ?? placeholder,
      hint: `${stats?.remoteCount ?? 0} remote`,
      tone: 'neutral',
    },
    {
      label: 'Full-Time Roles',
      value: stats?.fullTime ?? placeholder,
      hint: `${stats?.verifiedCount ?? 0} verified`,
      tone: 'emerald',
    },
    {
      label: 'In Your Tracker',
      value: stats?.trackedCount ?? placeholder,
      hint: `${stats?.stageCounts?.Applied ?? 0} applied`,
      tone: 'neutral',
    },
  ];

  return (
    <div className="stats-strip" aria-label="Opportunity metrics">
      {items.map((item) => (
        <div key={item.label} className="stat-card">
          <div>
            <div className="stat-label">{item.label}</div>
            <div className="stat-value mono">{item.value}</div>
          </div>
          <span className={`stat-hint ${item.tone}`}>{item.hint}</span>
        </div>
      ))}
    </div>
  );
}
