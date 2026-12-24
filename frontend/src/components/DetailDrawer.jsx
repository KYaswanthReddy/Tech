import { useEffect, useState } from 'react';
import { getCompanyAvatar } from '../utils/avatar';
import { TRACKER_STAGES, typeBadgeClass } from '../utils/constants';
import { formatDeadlineMeta, formatRelativeDate, safeExternalUrl } from '../utils/formatters';

export default function DetailDrawer({
  opportunity,
  track,
  onClose,
  onEdit,
  onDelete,
  onVoteHelpful,
  onSaveTrack,
  onRemoveTrack,
  onCopyLink,
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [noteDraft, setNoteDraft] = useState(track?.notes || '');
  const [stageDraft, setStageDraft] = useState(track?.stage || 'Saved');

  useEffect(() => {
    setNoteDraft(track?.notes || '');
    setStageDraft(track?.stage || 'Saved');
    setConfirmDelete(false);
  }, [opportunity?.id, track?.notes, track?.stage]);

  if (!opportunity) return null;

  const avatar = getCompanyAvatar(opportunity.company);
  const deadline = formatDeadlineMeta(opportunity.deadline);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(opportunity.id);
      onClose();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <div className="backdrop" onClick={onClose} />
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        <div className="drawer-header">
          <div className="opp-identity">
            <div
              className="company-avatar"
              style={{ background: avatar.bg, color: avatar.fg }}
              aria-hidden="true"
            >
              {avatar.initials}
            </div>
            <div>
              <h2 id="drawer-title" style={{ margin: 0, fontSize: '1.22rem', lineHeight: 1.25 }}>
                {opportunity.title}
              </h2>
              <div className="opp-company" style={{ marginTop: '0.28rem' }}>
                <strong>{opportunity.company}</strong>
                {opportunity.verified && (
                  <span className="badge verified">✓ Verified</span>
                )}
                <span>· Shared {formatRelativeDate(opportunity.createdAt)}</span>
              </div>
            </div>
          </div>

          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close details">
            ×
          </button>
        </div>

        <div className="drawer-body">
          <div className="opp-badges">
            <span className={`badge ${typeBadgeClass(opportunity.type)}`}>{opportunity.type}</span>
            <span className="badge">{opportunity.workMode}</span>
            <span className="badge">{opportunity.domain}</span>
            <span className={`badge ${deadline.tone}`}>{deadline.label}</span>
          </div>

          <div className="detail-grid">
            <div className="detail-box">
              <span>Compensation</span>
              <strong className="mono">{opportunity.compensationLabel}</strong>
            </div>
            <div className="detail-box">
              <span>Location</span>
              <strong>{opportunity.location}</strong>
            </div>
            <div className="detail-box">
              <span>Eligible Batch / Exp</span>
              <strong>
                {opportunity.batches?.length ? opportunity.batches.join(', ') : 'Open to all'}
              </strong>
            </div>
            <div className="detail-box">
              <span>Deadline</span>
              <strong>
                {opportunity.deadline
                  ? new Date(opportunity.deadline).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })
                  : 'Rolling intake'}
              </strong>
            </div>
          </div>

          {opportunity.sourceNote && (
            <div className="note-callout">
              <strong>Hiring / Referral tip:</strong> {opportunity.sourceNote}
            </div>
          )}

          <div className="drawer-section">
            <h4>Role Overview</h4>
            <p>{opportunity.summary}</p>
          </div>

          {opportunity.responsibilities?.length > 0 && (
            <div className="drawer-section">
              <h4>What You Will Do</h4>
              <ul className="bullet-list">
                {opportunity.responsibilities.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {opportunity.requirements?.length > 0 && (
            <div className="drawer-section">
              <h4>Requirements &amp; Eligibility</h4>
              <ul className="bullet-list">
                {opportunity.requirements.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {opportunity.perks?.length > 0 && (
            <div className="drawer-section">
              <h4>Perks &amp; Highlights</h4>
              <div className="tag-row">
                {opportunity.perks.map((perk) => (
                  <span key={perk} className="badge">
                    {perk}
                  </span>
                ))}
              </div>
            </div>
          )}

          {opportunity.tags?.length > 0 && (
            <div className="drawer-section">
              <h4>Skills &amp; Keywords</h4>
              <div className="tag-row">
                {opportunity.tags.map((tag) => (
                  <span key={tag} className="tag">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="tracker-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '0.86rem' }}>Personal Application Tracker</strong>
              {track && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => onRemoveTrack(opportunity.id)}
                >
                  Remove
                </button>
              )}
            </div>

            <div className="form-grid-2">
              <div className="field">
                <label htmlFor="drawer-stage">Application Stage</label>
                <select
                  id="drawer-stage"
                  className="select"
                  value={stageDraft}
                  onChange={(e) => setStageDraft(e.target.value)}
                >
                  {TRACKER_STAGES.map((stage) => (
                    <option key={stage} value={stage}>
                      {stage}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                <button
                  type="button"
                  className="btn"
                  style={{ width: '100%' }}
                  onClick={() => onSaveTrack(opportunity.id, stageDraft, noteDraft)}
                >
                  {track ? 'Update Stage & Note' : 'Save to Tracker'}
                </button>
              </div>
            </div>

            <div className="field">
              <label htmlFor="drawer-note">Private Note (referral, date, follow-up)</label>
              <input
                id="drawer-note"
                className="input"
                placeholder="e.g., Messaged alumni on LinkedIn for referral"
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
              />
            </div>
          </div>

          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Shared by <strong>{opportunity.sharedBy || 'K Yaswanth Reddy'}</strong>
          </div>
        </div>

        <div className="drawer-footer">
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="action-pill"
              onClick={() => onVoteHelpful(opportunity.id)}
            >
              ▲ Helpful ({opportunity.helpfulCount || 0})
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => onCopyLink(opportunity)}
            >
              Copy Link
            </button>
            {confirmDelete ? (
              <>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setConfirmDelete(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  disabled={deleting}
                  onClick={handleDelete}
                >
                  {deleting ? 'Removing...' : 'Confirm'}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onEdit(opportunity)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => setConfirmDelete(true)}
                >
                  Delete
                </button>
              </>
            )}
          </div>

          <a
            className="btn btn-primary"
            href={safeExternalUrl(opportunity.applyUrl)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Apply Now ↗
          </a>
        </div>
      </aside>
    </>
  );
}
