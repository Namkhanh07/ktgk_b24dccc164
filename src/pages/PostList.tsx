import React, { useMemo, useState } from 'react';
import { usePosts } from '../context/PostContext';
import PostCard from '../components/PostCard';
import { Link, useNavigate } from 'react-router-dom';

const PostList: React.FC = () => {
  const { posts } = usePosts();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(p => p.title.toLowerCase().includes(q));
  }, [posts, query]);

  return (
    <div>
      <div className="top-bar">
        <div className="count">Tổng: {posts.length} bài viết</div>
        <div style={{marginLeft:12}}>
          <Link to="/posts/create" className="btn btn-primary">Viết bài mới</Link>
        </div>
        <div className="search">
          <input placeholder="Tìm theo tiêu đề..." value={query} onChange={e=>setQuery(e.target.value)} />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="form">Không tìm thấy bài viết</div>
      ) : (
        <section className="grid">
          {filtered.map(p => <PostCard key={p.id} post={p} />)}
        </section>
      )}
    </div>
  );
};

export default PostList;
