export default function EmptyState({
  title = 'No matching opportunities found',
  description = 'Try loosening one of your filters or share a new job or internship with the community.',
  onReset,
  resetLabel = 'Reset Filters',
  onCreate,
}) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      <p>{description}</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
        {onReset && (
          <button type="button" className="btn" onClick={onReset}>
            {resetLabel}
          </button>
        )}
        {onCreate && (
          <button type="button" className="btn btn-primary" onClick={onCreate}>
            + Share Opportunity
          </button>
        )}
      </div>
    </div>
  );
}
