import React, { useState } from 'react';
import { Category } from '../type/post';

type Props = {
  initial?: {
    title?: string;
    author?: string;
    thumbnail?: string;
    content?: string;
    category?: Category;
  };
  onCancel: () => void;
  onSubmit: (values: { title: string; author: string; thumbnail: string; content: string; category: Category }) => void;
  submitLabel?: string;
};

const categories: Category[] = ['Công nghệ','Du lịch','Ẩm thực','Đời sống','Khác'];

const PostForm: React.FC<Props> = ({ initial, onCancel, onSubmit, submitLabel = 'Đăng bài' }) => {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [author, setAuthor] = useState(initial?.author ?? '');
  const [thumbnail, setThumbnail] = useState(initial?.thumbnail ?? '');
  const [content, setContent] = useState(initial?.content ?? '');
  const [category, setCategory] = useState<Category>(initial?.category ?? 'Khác');

  const [errors, setErrors] = useState<Record<string,string>>({});

  const validate = () => {
    const e: Record<string,string> = {};
    if (title.trim().length < 10) e.title = 'Tiêu đề phải ít nhất 10 ký tự';
    if (author.trim().length < 3) e.author = 'Tác giả ít nhất 3 ký tự';
    if (content.trim().length < 50) e.content = 'Nội dung ít nhất 50 ký tự';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev?: React.FormEvent) => {
    ev?.preventDefault();
    if (!validate()) return;
    onSubmit({ title: title.trim(), author: author.trim(), thumbnail: thumbnail.trim() || 'https://picsum.photos/seed/default/600/400', content: content.trim(), category });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Tiêu đề</label>
        <input value={title} onChange={e=>setTitle(e.target.value)} type="text" />
        {errors.title && <div className="small" style={{color:'red'}}>{errors.title}</div>}
      </div>

      <div className="form-row">
        <label>Tác giả</label>
        <input value={author} onChange={e=>setAuthor(e.target.value)} type="text" />
        {errors.author && <div className="small" style={{color:'red'}}>{errors.author}</div>}
      </div>

      <div className="form-row">
        <label>URL ảnh thumbnail</label>
        <input value={thumbnail} onChange={e=>setThumbnail(e.target.value)} type="text" placeholder="https://..." />
      </div>

      <div className="form-row">
        <label>Thể loại</label>
        <select value={category} onChange={e=>setCategory(e.target.value as Category)}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="form-row">
        <label>Nội dung</label>
        <textarea value={content} onChange={e=>setContent(e.target.value)} />
        {errors.content && <div className="small" style={{color:'red'}}>{errors.content}</div>}
      </div>

      <div style={{display:'flex', gap:8}}>
        <button type="submit" className="btn btn-primary">{submitLabel}</button>
        <button type="button" onClick={onCancel} className="btn btn-ghost">Hủy</button>
      </div>
    </form>
  );
};

export default PostForm;
