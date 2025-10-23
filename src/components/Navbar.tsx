import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  return (
    <header className="navbar">
      <div style={{display:'flex', alignItems:'center', gap:10}}>
        <div className="logo" onClick={() => navigate('/posts')} style={{cursor:'pointer'}}>gk - Blog</div>
        <nav className="nav-links">
          <NavLink to="/posts" className={({isActive}) => isActive ? 'active' : ''}>Trang chủ</NavLink>
        </nav>
      </div>

      <div className="nav-actions">
        <button className="btn btn-primary" onClick={() => navigate('/posts/create')}>Viết bài</button>
      </div>
    </header>
  );
};

export default Navbar;
