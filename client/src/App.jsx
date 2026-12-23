import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { fetchHealth, fetchPosts } from './api';

export default function App() {
  const [health, setHealth] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchHealth(), fetchPosts()])
      .then(([healthData, postData]) => {
        setHealth(healthData);
        setPosts(postData);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar health={health} onOpenComposer={() => {}} />
      <main>
        <Hero onOpenComposer={() => {}} />
        <section id="feed" className="container">
          {loading ? (
            <div className="empty-state">
              <p>Loading tech updates...</p>
            </div>
          ) : (
            <div className="feed-grid">
              {posts.map((post) => (
                <article key={post.id} className="post-card">
                  <span className="badge">{post.category}</span>
                  <h3 className="post-title">{post.title}</h3>
                  <p className="post-summary">{post.summary}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
