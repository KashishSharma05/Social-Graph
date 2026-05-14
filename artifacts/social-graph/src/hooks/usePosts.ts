import { useState } from "react";
import { Post, Comment, MOCK_POSTS, MOCK_COMMENTS, MOCK_STORIES, Story } from "@/data/mockData";

const LS_POSTS_KEY = "sg-posts";
const LS_COMMENTS_KEY = "sg-comments";

function loadPosts(): Post[] {
  try {
    const s = localStorage.getItem(LS_POSTS_KEY);
    return s ? (JSON.parse(s) as Post[]) : [...MOCK_POSTS];
  } catch {
    return [...MOCK_POSTS];
  }
}

function loadComments(): Comment[] {
  try {
    const s = localStorage.getItem(LS_COMMENTS_KEY);
    return s ? (JSON.parse(s) as Comment[]) : [...MOCK_COMMENTS];
  } catch {
    return [...MOCK_COMMENTS];
  }
}

// Global mutable state — shared across all hook instances
let globalPosts: Post[] = loadPosts();
let globalComments: Comment[] = loadComments();
let globalStories: Story[] = [...MOCK_STORIES];
let subscribers: (() => void)[] = [];

function notifySubscribers() {
  subscribers.forEach((fn) => fn());
  localStorage.setItem(LS_POSTS_KEY, JSON.stringify(globalPosts));
  localStorage.setItem(LS_COMMENTS_KEY, JSON.stringify(globalComments));
}

export function usePosts() {
  const [, forceUpdate] = useState(0);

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

  const toggleBookmark = (postId: string) => {
    globalPosts = globalPosts.map((p) =>
      p.id === postId ? { ...p, isBookmarked: !p.isBookmarked } : p
    );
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
      isBookmarked: false,
      createdAt: new Date().toISOString(),
      tags,
    };
    globalPosts = [newPost, ...globalPosts];
    notifySubscribers();
    return newPost;
  };

  const editPost = (postId: string, caption: string, tags: string[]) => {
    globalPosts = globalPosts.map((p) =>
      p.id === postId ? { ...p, caption, tags } : p
    );
    notifySubscribers();
  };

  const deletePost = (postId: string) => {
    globalPosts = globalPosts.filter((p) => p.id !== postId);
    globalComments = globalComments.filter((c) => c.postId !== postId);
    notifySubscribers();
  };

  const getPostById = (postId: string) => posts.find((p) => p.id === postId);
  const getPostsByUser = (userId: string) => posts.filter((p) => p.userId === userId);
  const getCommentsByPost = (postId: string) => comments.filter((c) => c.postId === postId);
  const getBookmarkedPosts = () => posts.filter((p) => p.isBookmarked);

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
    toggleBookmark,
    addComment,
    createPost,
    editPost,
    deletePost,
    getPostById,
    getPostsByUser,
    getCommentsByPost,
    getBookmarkedPosts,
    markStorySeen,
  };
}
