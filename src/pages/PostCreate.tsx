import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePosts } from '../context/PostContext';

const PostDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { findPost, deletePost } = usePosts();

  const post = id ? findPost(id) : undefined;

  if (!post) return <div className="form">Bài viết không tồn tại</div>;

  const handleDelete = () => {
    if (confirm('Bạn có chắc muốn xóa bài viết này?')) {
      deletePost(post.id);
      navigate('/posts');
    }
  };

  return (
    <article className="form">
      <button className="btn" onClick={() => navigate('/posts')}>Quay lại</button>
      <h1>{post.title}</h1>
      <div className="meta">{post.author} • {new Date(post.createdAt).toLocaleString()}</div>
      <img src={post.thumbnail} alt={post.title} style={{width:'100%', maxHeight:420, objectFit:'cover', marginTop:12, borderRadius:8}} />
      <div style={{marginTop:12, whiteSpace:'pre-wrap'}}>{post.content}</div>

      <div style={{marginTop:12, display:'flex', gap:8}}>
        <button className="btn btn-primary" onClick={() => navigate(`/posts/edit/${post.id}`)}>Chỉnh sửa</button>
        <button className="btn btn-danger" onClick={handleDelete}>Xóa bài viết</button>
      </div>
    </article>
  );
};

export default PostDetail;
