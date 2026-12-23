export default function StatsStrip({ stats, loading }) {
  const items = [
    { label: 'Published Updates', value: stats?.totalPosts ?? (loading ? '—' : 0) },
    { label: 'Topics Covered', value: stats?.categoriesCount ?? (loading ? '—' : 0) },
    { label: 'Total Upvotes', value: stats?.totalLikes ?? (loading ? '—' : 0) },
  ];

  return (
    <div className="container">
      <div className="stats-strip">
        {items.map((item) => (
          <div key={item.label} className="stat-card">
            <div className="stat-value mono">{item.value}</div>
            <div className="stat-label">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
