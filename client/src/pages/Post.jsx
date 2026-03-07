import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPost } from '../utils/api';

function Post() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadPost();
  }, [id]);

  const loadPost = async () => {
    try {
      const result = await getPost(id);
      if (result.success) {
        setPost(result.data);
      } else {
        setError('Post not found');
      }
    } catch (err) {
      setError('Error loading post');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatContent = (content) => {
    return content.split('\n\n').map((paragraph, index) => {
      if (paragraph.startsWith('## ')) {
        return <h2 key={index}>{paragraph.substring(3)}</h2>;
      }
      if (paragraph.startsWith('### ')) {
        return <h3 key={index}>{paragraph.substring(4)}</h3>;
      }
      if (paragraph.startsWith('```')) {
        const code = paragraph.replace(/```\w*\n?/g, '');
        return <pre key={index}><code>{code}</code></pre>;
      }
      if (paragraph.includes('\n- ') || paragraph.startsWith('- ')) {
        const items = paragraph.split('\n').filter(item => item.startsWith('- '));
        return (
          <ul key={index}>
            {items.map((item, i) => <li key={i}>{item.substring(2)}</li>)}
          </ul>
        );
      }
      if (paragraph.match(/^\d+\./)) {
        const items = paragraph.split('\n').filter(item => item.match(/^\d+\./));
        return (
          <ol key={index}>
            {items.map((item, i) => (
              <li key={i}>{item.replace(/^\d+\.\s*/, '')}</li>
            ))}
          </ol>
        );
      }
      return <p key={index}>{paragraph}</p>;
    });
  };

  if (loading) {
    return <div className="loading">Loading post...</div>;
  }

  if (error) {
    return <div className="empty-state">{error}</div>;
  }

  return (
    <>
      <article className="single-post">
        <h1>{post.title}</h1>
        <div className="post-meta">
          <span>By {post.author}</span>
          <span>{formatDate(post.createdAt)}</span>
        </div>
        <div className="post-body">
          {formatContent(post.content)}
        </div>
      </article>
      <Link to="/" className="back-link">&larr; Back to all posts</Link>
    </>
  );
}

export default Post;
