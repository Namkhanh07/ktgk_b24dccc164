import React, { createContext, useContext, useState } from 'react';
import { Post } from '../type/post';
import { initialPosts } from '../data';

type ContextType = {
  posts: Post[];
  createPost: (p: Omit<Post, 'id' | 'createdAt'>) => Post;
  updatePost: (id: string, p: Omit<Post, 'id' | 'createdAt'>) => Post | undefined;
  deletePost: (id: string) => boolean;
  findPost: (id: string) => Post | undefined;
};

const PostsContext = createContext<ContextType | undefined>(undefined);

export const PostsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>(() => {
    // We'll keep initial in memory. If you want persistence, replace with localStorage.
    return initialPosts;
  });

  const createPost = (p: Omit<Post, 'id' | 'createdAt'>) => {
    const newPost: Post = {
      ...p,
      id: 'p' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    setPosts(prev => [newPost, ...prev]);
    return newPost;
  };

  const updatePost = (id: string, p: Omit<Post, 'id' | 'createdAt'>) => {
    let updated: Post | undefined;
    setPosts(prev => prev.map(it => {
      if (it.id === id) {
        updated = { ...it, ...p };
        return updated!;
      }
      return it;
    }));
    return updated;
  };

  const deletePost = (id: string) => {
    const exist = posts.some(p => p.id === id);
    if (!exist) return false;
    setPosts(prev => prev.filter(p => p.id !== id));
    return true;
  };

  const findPost = (id: string) => posts.find(p => p.id === id);

  return (
    <PostsContext.Provider value={{ posts, createPost, updatePost, deletePost, findPost }}>
      {children}
    </PostsContext.Provider>
  );
};

export const usePosts = () => {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error('usePosts must be used within PostsProvider');
  return ctx;
};
