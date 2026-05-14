import { useEffect, useState } from "react";
import { useRoute, useLocation, Link } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { usePosts } from "@/hooks/usePosts";
import { useUsers } from "@/hooks/useUsers";
import { AppLayout } from "@/components/layout/AppLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, MessageCircle, Bookmark, ArrowLeft, Send } from "lucide-react";
import { formatRelativeTime, formatCount, cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function PostDetail() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/post/:postId");
  const { currentUser } = useAuth();
  const { posts, comments, toggleLike, addComment, getCommentsByPost } = usePosts();
  const { getUserById } = useUsers();
  const { toast } = useToast();
  const [commentText, setCommentText] = useState("");
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (!currentUser) setLocation("/login");
  }, [currentUser]);

  if (!currentUser) return null;

  const postId = params?.postId ?? "";
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return (
      <AppLayout>
        <div className="text-center py-20 text-muted-foreground">
          <p className="font-semibold">Post not found</p>
          <Link href="/">
            <Button variant="outline" size="sm" className="mt-4">Back to feed</Button>
          </Link>
        </div>
      </AppLayout>
    );
  }

  const author = getUserById(post.userId);
  const postComments = getCommentsByPost(post.id);

  const handleLike = () => {
    toggleLike(post.id);
  };

  const handleComment = () => {
    if (!commentText.trim()) return;
    addComment(post.id, currentUser.id, commentText.trim());
    setCommentText("");
    toast({ title: "Comment added" });
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto" data-testid="post-detail-page">
        {/* Back button */}
        <button
          data-testid="btn-back"
          onClick={() => setLocation("/")}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to feed
        </button>

        <div className="bg-card border border-card-border rounded-2xl overflow-hidden">
          <div className="md:flex">
            {/* Image column */}
            <div className="md:w-3/5 relative aspect-square md:aspect-auto bg-muted">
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
                data-testid="post-detail-image"
              />
            </div>

            {/* Right column */}
            <div className="md:w-2/5 flex flex-col max-h-[600px]">
              {/* Author header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border flex-shrink-0">
                {author && (
                  <Link href={`/profile/${author.username}`}>
                    <div className="flex items-center gap-2.5 cursor-pointer" data-testid="post-detail-author">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={author.avatarUrl} />
                        <AvatarFallback>{author.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-semibold text-card-foreground leading-none">{author.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">@{author.username}</p>
                      </div>
                    </div>
                  </Link>
                )}
              </div>

              {/* Caption + comments */}
              <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
                {/* Caption */}
                <div className="flex gap-2.5">
                  {author && (
                    <Avatar className="w-7 h-7 flex-shrink-0 mt-0.5">
                      <AvatarImage src={author.avatarUrl} />
                      <AvatarFallback>{author.name[0]}</AvatarFallback>
                    </Avatar>
                  )}
                  <div>
                    <p className="text-sm text-card-foreground leading-snug">
                      <span className="font-semibold mr-1.5">{author?.username}</span>
                      {post.caption}
                    </p>
                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {post.tags.map((tag) => (
                          <span key={tag} className="text-xs text-primary font-medium">#{tag}</span>
                        ))}
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground mt-1">{formatRelativeTime(post.createdAt)}</p>
                  </div>
                </div>

                {/* Comments */}
                {postComments.length > 0 && (
                  <div className="space-y-3">
                    {postComments.map((comment) => {
                      const commentUser = getUserById(comment.userId);
                      return (
                        <motion.div
                          key={comment.id}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex gap-2.5"
                          data-testid={`comment-detail-${comment.id}`}
                        >
                          <Avatar className="w-7 h-7 flex-shrink-0 mt-0.5">
                            <AvatarImage src={commentUser?.avatarUrl} />
                            <AvatarFallback>{commentUser?.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="text-sm text-card-foreground leading-snug">
                              <span className="font-semibold mr-1.5">{commentUser?.username}</span>
                              {comment.text}
                            </p>
                            <div className="flex items-center gap-3 mt-1">
                              <p className="text-xs text-muted-foreground">{formatRelativeTime(comment.createdAt)}</p>
                              <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                                {comment.likesCount > 0 ? `${comment.likesCount} likes` : "Like"}
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Actions bar */}
              <div className="border-t border-border px-4 py-3 space-y-2.5 flex-shrink-0">
                <div className="flex items-center gap-1">
                  <button
                    data-testid="btn-like-detail"
                    onClick={handleLike}
                    className={cn(
                      "flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl transition-all duration-150",
                      post.isLiked
                        ? "text-rose-500 bg-rose-50 dark:bg-rose-950/30"
                        : "text-muted-foreground hover:text-rose-500 hover:bg-rose-50"
                    )}
                  >
                    <Heart className={cn("w-5 h-5", post.isLiked ? "fill-rose-500 stroke-rose-500" : "")} />
                    <span className="text-sm font-medium">{formatCount(post.likesCount)}</span>
                  </button>
                  <div className="flex items-center gap-1.5 px-2.5 py-1.5 text-muted-foreground">
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">{formatCount(post.commentsCount)}</span>
                  </div>
                  <button
                    data-testid="btn-save-detail"
                    className="ml-auto p-1.5 rounded-xl text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Bookmark className="w-5 h-5" />
                  </button>
                </div>

                {/* Add comment input */}
                <div className="flex items-center gap-2">
                  <Avatar className="w-6 h-6 flex-shrink-0">
                    <AvatarImage src={currentUser.avatarUrl} />
                    <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
                  </Avatar>
                  <Input
                    data-testid="input-comment-detail"
                    placeholder="Add a comment..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleComment()}
                    className="border-none shadow-none bg-transparent text-sm h-7 px-0 focus-visible:ring-0"
                  />
                  <button
                    data-testid="btn-submit-comment-detail"
                    onClick={handleComment}
                    disabled={!commentText.trim()}
                    className="text-primary disabled:text-muted-foreground transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
