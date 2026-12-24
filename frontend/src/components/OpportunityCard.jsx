import { getCompanyAvatar } from '../utils/avatar';
import { typeBadgeClass } from '../utils/constants';
import { formatDeadlineMeta, formatRelativeDate, safeExternalUrl } from '../utils/formatters';

export default function OpportunityCard({
  opportunity,
  savedStage,
  onSelect,
  onToggleSave,
  onVoteHelpful,
}) {
  const avatar = getCompanyAvatar(opportunity.company);
  const deadline = formatDeadlineMeta(opportunity.deadline);

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(opportunity);
    }
  };

  return (
    <article
      className={`opp-card ${deadline.expired ? 'expired' : ''}`}
      onClick={() => onSelect(opportunity)}
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="opp-head">
        <div className="opp-identity">
          <div
            className="company-avatar"
            style={{ background: avatar.bg, color: avatar.fg }}
            aria-hidden="true"
          >
            {avatar.initials}
          </div>
          <div style={{ minWidth: 0 }}>
            <h3 className="opp-title">{opportunity.title}</h3>
            <div className="opp-company">
              <strong>{opportunity.company}</strong>
              {opportunity.verified && (
                <span className="verified-dot" title="Verified posting" aria-label="Verified">
                  ✓
                </span>
              )}
              <span>· {formatRelativeDate(opportunity.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="opp-badges">
        <span className={`badge ${typeBadgeClass(opportunity.type)}`}>{opportunity.type}</span>
        <span className="badge">{opportunity.workMode}</span>
        <span className={`badge ${deadline.tone}`}>{deadline.label}</span>
      </div>

      <p className="opp-summary">{opportunity.summary}</p>

      <div className="opp-facts">
        <span className="opp-comp">{opportunity.compensationLabel}</span>
        <span className="opp-loc">{opportunity.location}</span>
      </div>

      <div className="tag-row">
        {(opportunity.batches || []).slice(0, 2).map((batch) => (
          <span key={batch} className="tag">
            Batch {batch}
          </span>
        ))}
        {(opportunity.tags || []).slice(0, 3).map((tag) => (
          <span key={tag} className="tag">
            #{tag}
          </span>
        ))}
      </div>

      <div className="opp-footer" onClick={(e) => e.stopPropagation()}>
        <div className="opp-footer-left">
          <button
            type="button"
            className="action-pill"
            onClick={() => onVoteHelpful(opportunity.id)}
            aria-label={`Mark ${opportunity.title} helpful`}
          >
            ▲ {opportunity.helpfulCount || 0}
          </button>
          <button
            type="button"
            className={`action-pill ${savedStage ? 'saved' : ''}`}
            onClick={() => onToggleSave(opportunity.id)}
          >
            {savedStage ? `✓ ${savedStage}` : '☆ Save'}
          </button>
        </div>

        <a
          className="btn btn-primary btn-sm"
          href={safeExternalUrl(opportunity.applyUrl)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Apply ↗
        </a>
      </div>
    </article>
  );
}
