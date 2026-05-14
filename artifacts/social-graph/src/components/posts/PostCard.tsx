import { useState } from "react";
import { Link } from "wouter";
import { Heart, MessageCircle, MoreHorizontal, Trash2, Bookmark, Share2, Pencil } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Post, Comment } from "@/data/mockData";
import { useUsers } from "@/hooks/useUsers";
import { useAuth } from "@/contexts/AuthContext";
import { usePosts } from "@/hooks/usePosts";
import { formatRelativeTime, formatCount, cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { EditPostModal } from "./EditPostModal";

interface PostCardProps {
  post: Post;
  comments: Comment[];
  compact?: boolean;
}

export function PostCard({ post, comments, compact }: PostCardProps) {
  const { getUserById } = useUsers();
  const { currentUser } = useAuth();
  const { toggleLike, toggleBookmark, addComment, deletePost } = usePosts();
  const { toast } = useToast();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [showAllComments, setShowAllComments] = useState(false);
  const [heartAnim, setHeartAnim] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const author = getUserById(post.userId);
  if (!author) return null;

  const postComments = comments.filter((c) => c.postId === post.id);
  const displayComments = showAllComments ? postComments : postComments.slice(0, 2);
  const isOwner = currentUser?.id === post.userId || currentUser?.id === "u0";

  const handleLike = () => {
    toggleLike(post.id);
    if (!post.isLiked) {
      setHeartAnim(true);
      setTimeout(() => setHeartAnim(false), 600);
    }
  };

  const handleBookmark = () => {
    toggleBookmark(post.id);
    toast({
      title: post.isBookmarked ? "Removed from saved" : "Post saved",
      description: post.isBookmarked ? undefined : "Find it in your Saved tab.",
    });
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/post/${post.id}`;
    try {
      await navigator.clipboard.writeText(url);
      toast({ title: "Link copied!", description: "Post link copied to clipboard." });
    } catch {
      toast({ title: "Share", description: url });
    }
  };

  const handleAddComment = () => {
    if (!currentUser || !commentText.trim()) return;
    addComment(post.id, currentUser.id, commentText.trim());
    setCommentText("");
    toast({ title: "Comment posted" });
  };

  const handleDelete = () => {
    deletePost(post.id);
    toast({ title: "Post deleted", description: "Your post has been removed." });
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-card border border-card-border rounded-2xl overflow-hidden"
        data-testid={`post-card-${post.id}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3">
          <Link href={`/profile/${author.username}`}>
            <div className="flex items-center gap-3 cursor-pointer" data-testid={`post-author-${post.id}`}>
              <div className="relative">
                <Avatar className="w-9 h-9 ring-2 ring-primary/20">
                  <AvatarImage src={author.avatarUrl} alt={author.name} />
                  <AvatarFallback>{author.name[0]}</AvatarFallback>
                </Avatar>
                {author.isOnline && (
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 ring-2 ring-card" />
                )}
              </div>
              <div>
                <p className="text-sm font-semibold text-card-foreground leading-none">{author.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  @{author.username}
                  {author.isOnline ? (
                    <span className="ml-1.5 text-green-500 font-medium">● online</span>
                  ) : (
                    <span className="ml-1.5">· {formatRelativeTime(post.createdAt)}</span>
                  )}
                </p>
              </div>
            </div>
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-1.5 rounded-full hover:bg-accent transition-colors" data-testid={`btn-post-menu-${post.id}`}>
                <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleShare} className="gap-2">
                <Share2 className="w-4 h-4" />
                Copy link
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleBookmark} className="gap-2">
                <Bookmark className={cn("w-4 h-4", post.isBookmarked && "fill-foreground")} />
                {post.isBookmarked ? "Unsave post" : "Save post"}
              </DropdownMenuItem>
              {isOwner && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setEditOpen(true)} className="gap-2">
                    <Pencil className="w-4 h-4" />
                    Edit post
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    data-testid={`btn-delete-post-${post.id}`}
                    className="text-destructive focus:text-destructive gap-2"
                    onClick={handleDelete}
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete post
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Image */}
        <Link href={`/post/${post.id}`}>
          <div className="relative aspect-square bg-muted cursor-pointer overflow-hidden">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-muted animate-pulse" />
            )}
            <img
              src={post.imageUrl}
              alt={post.caption}
              className={cn(
                "w-full h-full object-cover transition-opacity duration-300",
                imageLoaded ? "opacity-100" : "opacity-0"
              )}
              onLoad={() => setImageLoaded(true)}
              data-testid={`post-image-${post.id}`}
            />
            {/* Double-tap like overlay */}
            <AnimatePresence>
              {heartAnim && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1.2, opacity: 1 }}
                  exit={{ scale: 1.5, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Heart className="w-20 h-20 text-white fill-white drop-shadow-lg" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Link>

        {/* Actions */}
        <div className="px-4 py-3 space-y-2.5">
          <div className="flex items-center gap-1">
            {/* Like */}
            <button
              data-testid={`btn-like-${post.id}`}
              onClick={handleLike}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl transition-all duration-150 group",
                post.isLiked
                  ? "text-rose-500 bg-rose-50 dark:bg-rose-950/30"
                  : "text-muted-foreground hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30"
              )}
            >
              <motion.div
                animate={post.isLiked ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Heart
                  className={cn("w-5 h-5 transition-all", post.isLiked ? "fill-rose-500 stroke-rose-500" : "")}
                />
              </motion.div>
              <span className="text-sm font-medium tabular-nums">{formatCount(post.likesCount)}</span>
            </button>

            {/* Comment */}
            <Link href={`/post/${post.id}`}>
              <button
                data-testid={`btn-comment-${post.id}`}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-150"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm font-medium tabular-nums">{formatCount(post.commentsCount)}</span>
              </button>
            </Link>

            {/* Share */}
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-150"
              data-testid={`btn-share-${post.id}`}
            >
              <Share2 className="w-4 h-4" />
            </button>

            {/* Bookmark */}
            <button
              data-testid={`btn-save-${post.id}`}
              onClick={handleBookmark}
              className={cn(
                "ml-auto flex items-center gap-1.5 p-1.5 rounded-xl transition-all duration-150",
                post.isBookmarked
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-primary hover:bg-primary/10"
              )}
            >
              <motion.div
                animate={post.isBookmarked ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                transition={{ duration: 0.25 }}
              >
                <Bookmark className={cn("w-5 h-5", post.isBookmarked && "fill-primary stroke-primary")} />
              </motion.div>
            </button>
          </div>

          {/* Caption */}
          {post.caption && (
            <div>
              <p className="text-sm text-card-foreground leading-snug">
                <Link href={`/profile/${author.username}`}>
                  <span className="font-semibold mr-1.5 hover:underline cursor-pointer">{author.username}</span>
                </Link>
                {post.caption}
              </p>
            </div>
          )}

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {post.tags.map((tag) => (
                <span key={tag} className="text-xs text-primary font-medium cursor-pointer hover:underline">#{tag}</span>
              ))}
            </div>
          )}

          {/* Comments preview */}
          {!compact && postComments.length > 0 && (
            <div className="space-y-1.5">
              {displayComments.map((comment) => {
                const commentAuthor = getUserById(comment.userId);
                return (
                  <div key={comment.id} className="flex gap-2" data-testid={`comment-${comment.id}`}>
                    <Avatar className="w-5 h-5 flex-shrink-0 mt-0.5">
                      <AvatarImage src={commentAuthor?.avatarUrl} />
                      <AvatarFallback>{commentAuthor?.name[0]}</AvatarFallback>
                    </Avatar>
                    <p className="text-xs text-card-foreground leading-snug">
                      <Link href={`/profile/${commentAuthor?.username}`}>
                        <span className="font-semibold mr-1 cursor-pointer hover:underline">{commentAuthor?.username}</span>
                      </Link>
                      {comment.text}
                    </p>
                  </div>
                );
              })}
              {postComments.length > 2 && !showAllComments && (
                <button
                  data-testid="btn-view-more-comments"
                  onClick={() => setShowAllComments(true)}
                  className="text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  View all {postComments.length} comments
                </button>
              )}
            </div>
          )}

          {/* Add comment */}
          {currentUser && !compact && (
            <div className="flex items-center gap-2 pt-1 border-t border-border">
              <Avatar className="w-6 h-6 flex-shrink-0">
                <AvatarImage src={currentUser.avatarUrl} />
                <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
              </Avatar>
              <Input
                data-testid={`input-comment-${post.id}`}
                placeholder="Add a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
                className="border-none shadow-none bg-transparent text-sm h-7 px-0 focus-visible:ring-0 placeholder:text-muted-foreground/60"
              />
              {commentText.trim() && (
                <button
                  data-testid={`btn-submit-comment-${post.id}`}
                  onClick={handleAddComment}
                  className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors flex-shrink-0"
                >
                  Post
                </button>
              )}
            </div>
          )}
        </div>
      </motion.div>

      <EditPostModal post={post} open={editOpen} onClose={() => setEditOpen(false)} />
    </>
  );
}
