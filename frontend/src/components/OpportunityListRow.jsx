import { getCompanyAvatar } from '../utils/avatar';
import { typeBadgeClass } from '../utils/constants';
import { formatDeadlineMeta, safeExternalUrl } from '../utils/formatters';

export default function OpportunityListRow({
  opportunity,
  savedStage,
  onSelect,
  onToggleSave,
}) {
  const avatar = getCompanyAvatar(opportunity.company);
  const deadline = formatDeadlineMeta(opportunity.deadline);

  return (
    <article
      className="list-row"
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
      <div className="opp-identity">
        <div
          className="company-avatar sm"
          style={{ background: avatar.bg, color: avatar.fg }}
          aria-hidden="true"
        >
          {avatar.initials}
        </div>
        <div style={{ minWidth: 0 }}>
          <div className="opp-title" style={{ fontSize: '0.94rem' }}>
            {opportunity.title}
          </div>
          <div className="opp-company">
            <strong>{opportunity.company}</strong>
            <span>· {opportunity.location}</span>
          </div>
        </div>
      </div>

      <div className="opp-badges">
        <span className={`badge ${typeBadgeClass(opportunity.type)}`}>{opportunity.type}</span>
        <span className="badge">{opportunity.workMode}</span>
        <span className={`badge ${deadline.tone}`}>{deadline.label}</span>
      </div>

      <div className="opp-comp" style={{ fontSize: '0.84rem' }}>
        {opportunity.compensationLabel}
      </div>

      <div className="opp-footer-left" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={`action-pill ${savedStage ? 'saved' : ''}`}
          onClick={() => onToggleSave(opportunity.id)}
        >
          {savedStage ? `✓ ${savedStage}` : 'Save'}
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
