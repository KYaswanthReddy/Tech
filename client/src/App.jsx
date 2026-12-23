import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsStrip from './components/StatsStrip';
import FilterBar from './components/FilterBar';
import PostCard from './components/PostCard';
import ComposerModal from './components/ComposerModal';
import PostReaderModal from './components/PostReaderModal';
import Footer from './components/Footer';
import Toast from './components/Toast';
import {
  createPost,
  deletePost,
  fetchHealth,
  fetchPosts,
  fetchStats,
  likePost,
  updatePost,
} from './api';

export default function App() {
  const [health, setHealth] = useState(null);
  const [stats, setStats] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('latest');
  const [composerOpen, setComposerOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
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
      // keep feed usable if stats call fails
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

  const handleOpenNew = () => {
    setEditingPost(null);
    setComposerOpen(true);
  };

  const handleSavePost = async (payload) => {
    if (editingPost) {
      const updated = await updatePost(editingPost.id, payload);
      setPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      setSelectedPost((prev) => (prev?.id === updated.id ? updated : prev));
      setEditingPost(null);
      refreshStats();
      showToast('Tech update saved!');
      return;
    }

    const created = await createPost(payload);
    setPosts((prev) => [created, ...prev]);
    refreshStats();
    showToast('Tech update published!');
  };

  const handleLikePost = async (id) => {
    try {
      const updated = await likePost(id);
      setPosts((prev) => prev.map((post) => (post.id === id ? updated : post)));
      setSelectedPost((prev) => (prev?.id === id ? updated : prev));
      refreshStats();
    } catch (err) {
      showToast(err.message || 'Could not like update', 'error');
    }
  };

  const handleEditFromReader = (post) => {
    setSelectedPost(null);
    setEditingPost(post);
    setComposerOpen(true);
  };

  const handleDeletePost = async (id) => {
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((post) => post.id !== id));
      refreshStats();
      showToast('Update deleted.');
    } catch (err) {
      showToast(err.message || 'Could not delete update', 'error');
      throw err;
    }
  };

  return (
    <>
      <Navbar health={health} onOpenComposer={handleOpenNew} />

      <main>
        <Hero onOpenComposer={handleOpenNew} />
        <StatsStrip stats={stats} loading={loading} />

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
              <button type="button" className="btn btn-primary" onClick={handleOpenNew}>
                + Post Update
              </button>
            </div>
          ) : (
            <div className="feed-grid">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onSelect={setSelectedPost}
                  onLike={handleLikePost}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />

      {composerOpen && (
        <ComposerModal
          initialPost={editingPost}
          onClose={() => {
            setComposerOpen(false);
            setEditingPost(null);
          }}
          onSubmit={handleSavePost}
        />
      )}

      {selectedPost && (
        <PostReaderModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
          onLike={handleLikePost}
          onEdit={handleEditFromReader}
          onDelete={handleDeletePost}
        />
      )}

      <Toast toast={toast} />
    </>
  );
}
