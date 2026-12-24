import { getCompanyAvatar } from '../utils/avatar';
import { typeBadgeClass } from '../utils/constants';
import { formatDeadlineMeta, safeExternalUrl } from '../utils/formatters';

export default function SpotlightCard({ opportunity, savedStage, onSelect, onToggleSave }) {
  if (!opportunity) return null;
  const avatar = getCompanyAvatar(opportunity.company);
  const deadline = formatDeadlineMeta(opportunity.deadline);

  return (
    <article
      className="spotlight"
      onClick={() => onSelect(opportunity)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(opportunity);
        }
      }}
    >
      <div className="spotlight-main">
        <div
          className="company-avatar"
          style={{ background: avatar.bg, color: avatar.fg }}
          aria-hidden="true"
        >
          {avatar.initials}
        </div>
        <div>
          <div className="spotlight-label">★ Featured Opportunity</div>
          <h3 className="spotlight-title">{opportunity.title}</h3>
          <div className="spotlight-meta">
            <strong>{opportunity.company}</strong>
            <span>·</span>
            <span>{opportunity.location}</span>
            <span className={`badge ${typeBadgeClass(opportunity.type)}`}>{opportunity.type}</span>
            <span className={`badge ${deadline.tone}`}>{deadline.label}</span>
            <span className="opp-comp">{opportunity.compensationLabel}</span>
          </div>
        </div>
      </div>

      <div className="spotlight-actions" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={`action-pill ${savedStage ? 'saved' : ''}`}
          onClick={() => onToggleSave(opportunity.id)}
        >
          {savedStage ? `✓ ${savedStage}` : '☆ Save'}
        </button>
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
