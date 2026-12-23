import { formatRelativeDate } from '../api';

export default function PostCard({ post, onSelect, onLike }) {
  const handleLikeClick = (event) => {
    event.stopPropagation();
    onLike(post.id);
  };

  return (
    <article
      className={`post-card ${post.featured ? 'featured' : ''}`}
      onClick={() => onSelect(post)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(post);
        }
      }}
    >
      <div className="post-meta-top">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <span className="badge">{post.category}</span>
          {post.featured && <span className="badge featured-badge">Featured</span>}
        </div>
        <span>
          {post.readTime || '2 min read'} · {formatRelativeDate(post.createdAt)}
        </span>
      </div>

      <h3 className="post-title">{post.title}</h3>
      <p className="post-summary">{post.summary}</p>

      {post.tags?.length > 0 && (
        <div className="tag-list">
          {post.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="tag mono">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="post-footer">
        <span>{post.author || 'K Yaswanth Reddy'}</span>
        <button
          type="button"
          className="like-btn"
          onClick={handleLikeClick}
          aria-label={`Like ${post.title}`}
        >
          <span>▲</span>
          <span>{post.likes || 0}</span>
        </button>
      </div>
    </article>
  );
}
