import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PostForm from '../components/PostForm';
import { usePosts } from '../context/PostContext';

const PostEdit: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { findPost, updatePost } = usePosts();

  const post = id ? findPost(id) : undefined;
  if (!post) return <div className="form">Bài viết không tồn tại</div>;

  const handleSubmit = (values: any) => {
    updatePost(post.id, values);
    alert('Cập nhật thành công!');
    navigate(`/posts/${post.id}`);
  };

  return (
    <div>
      <h2>Chỉnh sửa bài viết</h2>
      <PostForm
        initial={{
          title: post.title,
          author: post.author,
          thumbnail: post.thumbnail,
          content: post.content,
          category: post.category
        }}
        onCancel={() => navigate(`/posts/${post.id}`)}
        onSubmit={handleSubmit}
        submitLabel="Cập nhật"
      />
    </div>
  );
};

export default PostEdit;
