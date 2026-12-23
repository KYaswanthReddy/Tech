import { useState } from 'react';
import { CATEGORIES } from '../api';

const EDITABLE_CATEGORIES = CATEGORIES.filter((c) => c !== 'All');

export default function ComposerModal({ onClose, onSubmit, initialPost = null }) {
  const [form, setForm] = useState({
    title: initialPost?.title || '',
    summary: initialPost?.summary || '',
    content: initialPost?.content || '',
    category: initialPost?.category || 'Web Dev',
    tags: initialPost?.tags ? initialPost.tags.join(', ') : '',
    author: initialPost?.author || 'K Yaswanth Reddy',
    link: initialPost?.link || '',
    featured: Boolean(initialPost?.featured),
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.title.trim() || !form.summary.trim() || !form.content.trim()) {
      setError('Please fill in the title, summary, and full update content.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        tags: form.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Could not save update. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="composer-title"
      >
        <div className="modal-header">
          <div>
            <h2 id="composer-title">
              {initialPost ? 'Edit Tech Update' : 'Post a Tech Update'}
            </h2>
            <p style={{ margin: '0.2rem 0 0', fontSize: '0.86rem', color: 'var(--text-dim)' }}>
              Share a release note, learning, benchmark, or dev tip.
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          {error && <div className="form-error">{error}</div>}

          <div className="field">
            <label htmlFor="post-title">Title *</label>
            <input
              id="post-title"
              className="input"
              placeholder="e.g., Migrating our Express API to ES Modules"
              value={form.title}
              maxLength={140}
              onChange={(e) => updateField('title', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="post-summary">Short Summary *</label>
            <input
              id="post-summary"
              className="input"
              placeholder="One-line takeaway shown on the homepage card"
              value={form.summary}
              maxLength={280}
              onChange={(e) => updateField('summary', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="post-content">Full Update *</label>
            <textarea
              id="post-content"
              className="textarea"
              placeholder="Write your full notes here. Separate paragraphs with a blank line."
              value={form.content}
              onChange={(e) => updateField('content', e.target.value)}
            />
          </div>

          <div className="form-row-2">
            <div className="field">
              <label htmlFor="post-category">Category</label>
              <select
                id="post-category"
                className="select"
                value={form.category}
                onChange={(e) => updateField('category', e.target.value)}
              >
                {EDITABLE_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="post-tags">Tags (comma-separated)</label>
              <input
                id="post-tags"
                className="input"
                placeholder="MERN, React, Docker"
                value={form.tags}
                onChange={(e) => updateField('tags', e.target.value)}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="field">
              <label htmlFor="post-author">Author</label>
              <input
                id="post-author"
                className="input"
                value={form.author}
                onChange={(e) => updateField('author', e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="post-link">Reference URL (optional)</label>
              <input
                id="post-link"
                type="url"
                className="input"
                placeholder="https://github.com/..."
                value={form.link}
                onChange={(e) => updateField('link', e.target.value)}
              />
            </div>
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => updateField('featured', e.target.checked)}
            />
            <span>Highlight as featured update on the homepage</span>
          </label>

          <div className="modal-actions">
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Publishing...' : initialPost ? 'Save Changes' : 'Publish Update'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
