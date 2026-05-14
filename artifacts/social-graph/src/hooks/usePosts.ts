import { useState } from "react";
import { Post, Comment, MOCK_POSTS, MOCK_COMMENTS, MOCK_STORIES, Story } from "@/data/mockData";

// Global mutable state for posts & comments (simulates a store)
let globalPosts: Post[] = [...MOCK_POSTS];
let globalComments: Comment[] = [...MOCK_COMMENTS];
let globalStories: Story[] = [...MOCK_STORIES];
let subscribers: (() => void)[] = [];

function notifySubscribers() {
  subscribers.forEach((fn) => fn());
}

export function usePosts() {
  const [, forceUpdate] = useState(0);

  // Subscribe to changes
  const rerender = () => forceUpdate((n) => n + 1);
  if (!subscribers.includes(rerender)) {
    subscribers.push(rerender);
  }

  const posts = globalPosts;
  const comments = globalComments;
  const stories = globalStories;

  const toggleLike = (postId: string) => {
    globalPosts = globalPosts.map((p) => {
      if (p.id !== postId) return p;
      return {
        ...p,
        isLiked: !p.isLiked,
        likesCount: p.isLiked ? p.likesCount - 1 : p.likesCount + 1,
      };
    });
    notifySubscribers();
  };

  const addComment = (postId: string, userId: string, text: string) => {
    const newComment: Comment = {
      id: `c${Date.now()}`,
      postId,
      userId,
      text,
      createdAt: new Date().toISOString(),
      likesCount: 0,
    };
    globalComments = [newComment, ...globalComments];
    globalPosts = globalPosts.map((p) =>
      p.id === postId ? { ...p, commentsCount: p.commentsCount + 1 } : p
    );
    notifySubscribers();
  };

  const createPost = (userId: string, caption: string, imageUrl: string, tags: string[]) => {
    const newPost: Post = {
      id: `p${Date.now()}`,
      userId,
      imageUrl: imageUrl || `https://picsum.photos/seed/${Date.now()}/600/600`,
      caption,
      likesCount: 0,
      commentsCount: 0,
      isLiked: false,
      createdAt: new Date().toISOString(),
      tags,
    };
    globalPosts = [newPost, ...globalPosts];
    notifySubscribers();
    return newPost;
  };

  const deletePost = (postId: string) => {
    globalPosts = globalPosts.filter((p) => p.id !== postId);
    globalComments = globalComments.filter((c) => c.postId !== postId);
    notifySubscribers();
  };

  const getPostById = (postId: string) => posts.find((p) => p.id === postId);

  const getPostsByUser = (userId: string) => posts.filter((p) => p.userId === userId);

  const getCommentsByPost = (postId: string) =>
    comments.filter((c) => c.postId === postId);

  const markStorySeen = (storyId: string) => {
    globalStories = globalStories.map((s) =>
      s.id === storyId ? { ...s, seen: true } : s
    );
    notifySubscribers();
  };

  return {
    posts,
    comments,
    stories,
    toggleLike,
    addComment,
    createPost,
    deletePost,
    getPostById,
    getPostsByUser,
    getCommentsByPost,
    markStorySeen,
  };
}
