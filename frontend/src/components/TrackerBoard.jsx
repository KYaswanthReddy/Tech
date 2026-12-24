import { TRACKER_STAGES, typeBadgeClass } from '../utils/constants';
import { formatDeadlineMeta } from '../utils/formatters';
import EmptyState from './EmptyState';

export default function TrackerBoard({
  opportunities,
  tracks,
  onSelectOpportunity,
  onChangeStage,
  onRemoveTrack,
  onExplore,
}) {
  const oppMap = new Map(opportunities.map((item) => [item.id, item]));
  const enriched = tracks
    .map((track) => ({ track, opportunity: oppMap.get(track.opportunityId) }))
    .filter((entry) => Boolean(entry.opportunity));

  if (enriched.length === 0) {
    return (
      <section className="container tracker-board-wrap">
        <EmptyState
          title="Your application tracker is empty"
          description="Bookmark any job or internship from the Explore feed to organize applications across Saved, Applied, Interview, Offer, and Rejected stages."
          onReset={onExplore}
          resetLabel="Explore Opportunities"
        />
      </section>
    );
  }

  return (
    <section className="container tracker-board-wrap">
      <div className="feed-header" style={{ marginBottom: '1.25rem' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.35rem', letterSpacing: '-0.02em' }}>
            Application Tracker
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            Move saved jobs and internships through your pipeline and keep referral notes handy.
          </p>
        </div>
        <button type="button" className="btn" onClick={onExplore}>
          ← Browse More Roles
        </button>
      </div>

      <div className="tracker-columns">
        {TRACKER_STAGES.map((stage) => {
          const items = enriched.filter((entry) => entry.track.stage === stage);
          return (
            <div key={stage} className="tracker-col">
              <div className="tracker-col-head">
                <span>{stage}</span>
                <span className="nav-tab-count mono">{items.length}</span>
              </div>

              {items.length === 0 ? (
                <p style={{ margin: '0.4rem 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  No roles in {stage}.
                </p>
              ) : (
                items.map(({ track, opportunity }) => {
                  const deadline = formatDeadlineMeta(opportunity.deadline);
                  return (
                    <div key={track.opportunityId} className="tracker-item">
                      <div
                        className="tracker-item-title"
                        onClick={() => onSelectOpportunity(opportunity)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') onSelectOpportunity(opportunity);
                        }}
                      >
                        {opportunity.title}
                      </div>
                      <div className="tracker-item-meta">
                        <strong>{opportunity.company}</strong> · {opportunity.compensationLabel}
                      </div>
                      <div className="opp-badges">
                        <span className={`badge ${typeBadgeClass(opportunity.type)}`}>
                          {opportunity.type}
                        </span>
                        <span className={`badge ${deadline.tone}`}>{deadline.label}</span>
                      </div>
                      {track.notes && <div className="tracker-item-note">{track.notes}</div>}
                      <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                        <select
                          aria-label={`Move ${opportunity.title} stage`}
                          className="select"
                          style={{ padding: '0.32rem 0.5rem', fontSize: '0.76rem' }}
                          value={track.stage}
                          onChange={(e) =>
                            onChangeStage(opportunity.id, e.target.value, track.notes)
                          }
                        >
                          {TRACKER_STAGES.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          className="icon-btn"
                          style={{ width: 30, height: 30, fontSize: '0.85rem' }}
                          title="Remove from tracker"
                          aria-label={`Remove ${opportunity.title} from tracker`}
                          onClick={() => onRemoveTrack(opportunity.id)}
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
