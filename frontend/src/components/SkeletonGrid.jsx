export default function SkeletonGrid({ count = 6 }) {
  return (
    <div className="card-grid" aria-label="Loading opportunities">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="opp-card" style={{ cursor: 'default' }}>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <div className="skeleton" style={{ width: 44, height: 44, borderRadius: 12 }} />
            <div style={{ flex: 1, display: 'grid', gap: '0.45rem' }}>
              <div className="skeleton" style={{ height: 16, width: '78%' }} />
              <div className="skeleton" style={{ height: 12, width: '48%' }} />
            </div>
          </div>
          <div className="skeleton" style={{ height: 12, width: '60%' }} />
          <div className="skeleton" style={{ height: 34, width: '100%' }} />
          <div className="skeleton" style={{ height: 32, width: '100%', borderRadius: 10 }} />
        </div>
      ))}
    </div>
  );
}
