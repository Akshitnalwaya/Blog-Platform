import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllPosts } from '../utils/api';

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const result = await getAllPosts();
      if (result.success) {
        setPosts(result.data);
      }
    } catch (error) {
      console.error('Error loading posts');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getExcerpt = (content) => {
    return content.length > 150 ? content.substring(0, 150) + '...' : content;
  };

  if (loading) {
    return <div className="loading">Loading posts...</div>;
  }

  return (
    <>
      <section className="hero">
        <h1>Welcome to MyBlog</h1>
        <p>Explore articles on web development, programming, and technology</p>
      </section>

      <section className="posts-section">
        <h2>Latest Posts</h2>
        {posts.length > 0 ? (
          <div className="posts-grid">
            {posts.map(post => (
              <article
                key={post.id}
                className="post-card"
                onClick={() => navigate(`/post/${post.id}`)}
              >
                <h3>{post.title}</h3>
                <p>{getExcerpt(post.content)}</p>
                <div className="post-meta">
                  <span>{post.author}</span>
                  <span>{formatDate(post.createdAt)}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">No posts yet. Check back later!</div>
        )}
      </section>
    </>
  );
}

export default Home;
