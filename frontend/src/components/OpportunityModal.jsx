import { useState } from 'react';
import {
  BATCH_OPTIONS,
  DOMAINS,
  OPPORTUNITY_TYPES,
  WORK_MODES,
} from '../utils/constants';
import { formatDateInputValue } from '../utils/formatters';

export default function OpportunityModal({ initialData = null, onClose, onSubmit }) {
  const [form, setForm] = useState({
    title: initialData?.title || '',
    company: initialData?.company || '',
    type: initialData?.type || 'Internship',
    workMode: initialData?.workMode || 'Hybrid',
    domain: initialData?.domain || 'Software',
    location: initialData?.location || '',
    compensationLabel: initialData?.compensationLabel || '',
    currency: initialData?.currency || 'INR',
    batches: initialData?.batches || ['2026', '2027'],
    deadline: formatDateInputValue(initialData?.deadline),
    applyUrl: initialData?.applyUrl || '',
    sourceNote: initialData?.sourceNote || '',
    summary: initialData?.summary || '',
    responsibilities: (initialData?.responsibilities || []).join('\n'),
    requirements: (initialData?.requirements || []).join('\n'),
    perks: (initialData?.perks || []).join(', '),
    tags: (initialData?.tags || []).join(', '),
    verified: Boolean(initialData?.verified),
    featured: Boolean(initialData?.featured),
    sharedBy: initialData?.sharedBy || 'K Yaswanth Reddy',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleBatch = (batch) => {
    setForm((prev) => {
      const exists = prev.batches.includes(batch);
      return {
        ...prev,
        batches: exists
          ? prev.batches.filter((item) => item !== batch)
          : [...prev.batches, batch],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.title.trim() || !form.company.trim() || !form.location.trim() || !form.summary.trim()) {
      setError('Please complete Role Title, Company, Location, and Summary.');
      return;
    }
    if (!/^https?:\/\//i.test(form.applyUrl.trim())) {
      setError('Please provide a valid application URL starting with http:// or https://.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        deadline: form.deadline || null,
        responsibilities: form.responsibilities
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter(Boolean),
        requirements: form.requirements
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter(Boolean),
        perks: form.perks
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
        tags: form.tags
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Unable to save opportunity.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-wrap" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-header">
          <div>
            <h2 id="modal-title">
              {initialData ? 'Edit Opportunity' : 'Share a Job or Internship'}
            </h2>
            <p style={{ margin: '0.2rem 0 0', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Add verified details so students and developers can apply quickly.
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            ×
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit} noValidate>
          {error && <div className="form-error">{error}</div>}

          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="opp-title">Role Title *</label>
              <input
                id="opp-title"
                className="input"
                placeholder="e.g., SDE Intern (Summer 2027)"
                value={form.title}
                onChange={(e) => update('title', e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="opp-company">Company *</label>
              <input
                id="opp-company"
                className="input"
                placeholder="e.g., Razorpay"
                value={form.company}
                onChange={(e) => update('company', e.target.value)}
              />
            </div>
          </div>

          <div className="form-grid-3">
            <div className="field">
              <label htmlFor="opp-type">Type</label>
              <select
                id="opp-type"
                className="select"
                value={form.type}
                onChange={(e) => update('type', e.target.value)}
              >
                {OPPORTUNITY_TYPES.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="opp-mode">Work Mode</label>
              <select
                id="opp-mode"
                className="select"
                value={form.workMode}
                onChange={(e) => update('workMode', e.target.value)}
              >
                {WORK_MODES.map((mode) => (
                  <option key={mode} value={mode}>{mode}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="opp-domain">Domain</label>
              <select
                id="opp-domain"
                className="select"
                value={form.domain}
                onChange={(e) => update('domain', e.target.value)}
              >
                {DOMAINS.map((domain) => (
                  <option key={domain} value={domain}>{domain}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-grid-3">
            <div className="field">
              <label htmlFor="opp-location">Location *</label>
              <input
                id="opp-location"
                className="input"
                placeholder="Bengaluru / Remote"
                value={form.location}
                onChange={(e) => update('location', e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="opp-comp">Stipend / CTC</label>
              <input
                id="opp-comp"
                className="input"
                placeholder="₹50,000 / mo or ₹20 LPA"
                value={form.compensationLabel}
                onChange={(e) => update('compensationLabel', e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="opp-deadline">Deadline (blank = Rolling)</label>
              <input
                id="opp-deadline"
                type="date"
                className="input"
                value={form.deadline}
                onChange={(e) => update('deadline', e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label>Eligible Batches / Experience</label>
            <div className="pill-wrap">
              {BATCH_OPTIONS.map((batch) => (
                <button
                  key={batch}
                  type="button"
                  className={`chip ${form.batches.includes(batch) ? 'active' : ''}`}
                  onClick={() => toggleBatch(batch)}
                >
                  {batch}
                </button>
              ))}
            </div>
          </div>

          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="opp-url">Official Apply URL *</label>
              <input
                id="opp-url"
                type="url"
                className="input"
                placeholder="https://company.com/careers/role"
                value={form.applyUrl}
                onChange={(e) => update('applyUrl', e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="opp-shared">Shared By</label>
              <input
                id="opp-shared"
                className="input"
                value={form.sharedBy}
                onChange={(e) => update('sharedBy', e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="opp-summary">Summary *</label>
            <textarea
              id="opp-summary"
              className="textarea"
              placeholder="Concise overview of the team, product, and opportunity..."
              value={form.summary}
              onChange={(e) => update('summary', e.target.value)}
            />
          </div>

          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="opp-resp">Responsibilities (one per line)</label>
              <textarea
                id="opp-resp"
                className="textarea"
                placeholder="Ship scoped React features&#10;Write integration tests"
                value={form.responsibilities}
                onChange={(e) => update('responsibilities', e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="opp-req">Requirements (one per line)</label>
              <textarea
                id="opp-req"
                className="textarea"
                placeholder="Strong DSA fundamentals&#10;React or Node.js projects"
                value={form.requirements}
                onChange={(e) => update('requirements', e.target.value)}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="opp-tags">Skills / Tags (comma-separated)</label>
              <input
                id="opp-tags"
                className="input"
                placeholder="React, Node.js, MongoDB, AWS"
                value={form.tags}
                onChange={(e) => update('tags', e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="opp-perks">Perks (comma-separated)</label>
              <input
                id="opp-perks"
                className="input"
                placeholder="Remote, Relocation, PPO"
                value={form.perks}
                onChange={(e) => update('perks', e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="opp-note">Referral / Hiring Tip</label>
            <input
              id="opp-note"
              className="input"
              placeholder="Optional tip about referrals, test format, or portfolio expectations"
              value={form.sourceNote}
              onChange={(e) => update('sourceNote', e.target.value)}
            />
          </div>

          <div className="checkbox-strip">
            <label className="checkbox-inline">
              <input
                type="checkbox"
                checked={form.verified}
                onChange={(e) => update('verified', e.target.checked)}
              />
              Mark as Verified Source
            </label>
            <label className="checkbox-inline">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => update('featured', e.target.checked)}
              />
              Highlight in Featured Spotlight
            </label>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : initialData ? 'Save Changes' : 'Publish Opportunity'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
