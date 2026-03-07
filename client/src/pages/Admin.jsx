import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllPosts, createPost, updatePost, deletePost } from '../utils/api';

function Admin({ isAuthenticated }) {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    loadPosts();
  }, [isAuthenticated, navigate]);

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const postData = { title, content };
      let result;

      if (editingId) {
        result = await updatePost(editingId, postData);
      } else {
        result = await createPost(postData);
      }

      if (result.success) {
        resetForm();
        loadPosts();
      } else {
        alert(result.message || 'Error saving post');
      }
    } catch (error) {
      alert('Error saving post');
    }
  };

  const handleEdit = (post) => {
    setEditingId(post.id);
    setTitle(post.title);
    setContent(post.content);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }

    try {
      const result = await deletePost(id);
      if (result.success) {
        loadPosts();
      } else {
        alert(result.message || 'Error deleting post');
      }
    } catch (error) {
      alert('Error deleting post');
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (!isAuthenticated) {
    return null;
  }

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <>
      <h1>Admin Dashboard</h1>

      <section className="admin-section">
        <h2>{editingId ? 'Edit Post' : 'Create New Post'}</h2>
        <form onSubmit={handleSubmit} className="post-form">
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              rows="10"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update Post' : 'Create Post'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="admin-section">
        <h2>Manage Posts</h2>
        {posts.length > 0 ? (
          <div className="admin-posts-list">
            {posts.map(post => (
              <div key={post.id} className="admin-post-item">
                <div>
                  <h4>{post.title}</h4>
                  <p>{formatDate(post.createdAt)} - {post.author}</p>
                </div>
                <div className="admin-post-actions">
                  <button
                    className="btn btn-primary btn-small"
                    onClick={() => handleEdit(post)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-small"
                    onClick={() => handleDelete(post.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">No posts yet. Create your first post above!</div>
        )}
      </section>
    </>
  );
}

export default Admin;
