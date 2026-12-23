import { useState } from 'react';
import { formatRelativeDate } from '../api';

export default function PostReaderModal({
  post,
  onClose,
  onLike,
  onEdit,
  onDelete,
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const paragraphs = (post.content || '')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(post.id);
      onClose();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <article
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reader-title"
      >
        <div className="modal-header">
          <div style={{ display: 'grid', gap: '0.55rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
              <span className="badge">{post.category}</span>
              {post.featured && <span className="badge featured-badge">Featured</span>}
              <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                {post.readTime || '2 min read'} · {formatRelativeDate(post.createdAt)}
              </span>
            </div>
            <h2 id="reader-title" style={{ fontSize: '1.5rem', lineHeight: 1.25 }}>
              {post.title}
            </h2>
          </div>

          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close reader">
            ×
          </button>
        </div>

        <p
          style={{
            margin: '0 0 1.2rem',
            color: 'var(--text)',
            fontSize: '1rem',
            paddingLeft: '0.85rem',
            borderLeft: '2px solid var(--accent)',
          }}
        >
          {post.summary}
        </p>

        <div className="reader-body">
          {paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {post.tags?.length > 0 && (
          <div className="tag-list" style={{ marginBottom: '1rem' }}>
            {post.tags.map((tag) => (
              <span key={tag} className="tag mono">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {post.link && (
          <p style={{ margin: '0 0 1rem' }}>
            <a
              className="reader-link"
              href={post.link}
              target="_blank"
              rel="noreferrer"
            >
              Open reference link ↗
            </a>
          </p>
        )}

        <div
          className="modal-actions"
          style={{
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            borderTop: '1px solid var(--border)',
            paddingTop: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <button
              type="button"
              className="like-btn"
              onClick={() => onLike(post.id)}
            >
              <span>▲</span>
              <span>{post.likes || 0}</span>
            </button>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>
              by {post.author || 'K Yaswanth Reddy'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            {confirmDelete ? (
              <>
                <button
                  type="button"
                  className="btn"
                  onClick={() => setConfirmDelete(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  disabled={deleting}
                  onClick={handleDelete}
                >
                  {deleting ? 'Deleting...' : 'Confirm Delete'}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="btn"
                  onClick={() => onEdit(post)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => setConfirmDelete(true)}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
