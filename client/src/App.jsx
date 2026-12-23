import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FilterBar from './components/FilterBar';
import PostCard from './components/PostCard';
import ComposerModal from './components/ComposerModal';
import Toast from './components/Toast';
import { createPost, fetchHealth, fetchPosts, fetchStats, likePost } from './api';

export default function App() {
  const [health, setHealth] = useState(null);
  const [stats, setStats] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('latest');
  const [composerOpen, setComposerOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 2800);
  }, []);

  const refreshStats = useCallback(async () => {
    try {
      const data = await fetchStats();
      setStats(data);
    } catch {
      // ignore stats errors so feed stays responsive
    }
  }, []);

  useEffect(() => {
    fetchHealth().then(setHealth).catch(() => {});
    refreshStats();
  }, [refreshStats]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const timer = window.setTimeout(() => {
      fetchPosts({ category, search, sort })
        .then((data) => {
          if (active) setPosts(data);
        })
        .catch((err) => {
          if (active) showToast(err.message || 'Failed to load updates', 'error');
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 120);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [category, search, sort, showToast]);

  const handleCreatePost = async (payload) => {
    const created = await createPost(payload);
    setPosts((prev) => [created, ...prev]);
    refreshStats();
    showToast('Tech update published!');
  };

  const handleLikePost = async (id) => {
    try {
      const updated = await likePost(id);
      setPosts((prev) => prev.map((post) => (post.id === id ? updated : post)));
      refreshStats();
    } catch (err) {
      showToast(err.message || 'Could not like update', 'error');
    }
  };

  return (
    <>
      <Navbar health={health} onOpenComposer={() => setComposerOpen(true)} />

      <main>
        <Hero onOpenComposer={() => setComposerOpen(true)} />

        <section id="feed" className="container">
          <FilterBar
            category={category}
            onCategoryChange={setCategory}
            search={search}
            onSearchChange={setSearch}
            sort={sort}
            onSortChange={setSort}
          />

          {loading ? (
            <div className="empty-state">
              <p>Loading tech updates...</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="empty-state">
              <h3>No matching updates yet</h3>
              <p>Try clearing your filter or publish the first update in this category.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setComposerOpen(true)}
              >
                + Post Update
              </button>
            </div>
          ) : (
            <div className="feed-grid">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onSelect={() => {}}
                  onLike={handleLikePost}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {composerOpen && (
        <ComposerModal
          onClose={() => setComposerOpen(false)}
          onSubmit={handleCreatePost}
        />
      )}

      <Toast toast={toast} />
      {stats && <span hidden>{stats.totalPosts}</span>}
    </>
  );
}
