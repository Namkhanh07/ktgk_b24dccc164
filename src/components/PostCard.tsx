import React from 'react';
import { Post } from '../type/post';
import { Link, useNavigate } from 'react-router-dom';
import { usePosts } from '../context/PostContext';

const PostCard: React.FC<{ post: Post }> = ({ post }) => {
  const { deletePost } = usePosts();
  const navigate = useNavigate();

  const handleDelete = () => {
    if (confirm('Bạn có chắc muốn xóa bài viết này?')) {
      deletePost(post.id);
    }
  };

  return (
    <article className="card">
      <img src={post.thumbnail} alt={post.title} />
      <div className="card-content">
        <h3>{post.title}</h3>
        <div className="meta">{post.author} • {new Date(post.createdAt).toLocaleDateString()}</div>
        <p className="small">{post.content.slice(0, 100)}{post.content.length>100 ? '...' : ''}</p>
        <div className="actions">
          <Link to={`/posts/${post.id}`} className="btn btn-ghost">Đọc thêm</Link>
          <button className="btn btn-danger" onClick={handleDelete}>Xóa</button>
          <button className="btn" onClick={() => navigate(`/posts/edit/${post.id}`)}>Sửa</button>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
