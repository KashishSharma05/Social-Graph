import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { usePosts } from "@/hooks/usePosts";
import { AppLayout } from "@/components/layout/AppLayout";
import { PostCard } from "@/components/posts/PostCard";
import { Bookmark } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Saved() {
  const [, setLocation] = useLocation();
  const { currentUser } = useAuth();
  const { getBookmarkedPosts, getCommentsByPost } = usePosts();

  useEffect(() => {
    if (!currentUser) setLocation("/login");
  }, [currentUser]);

  if (!currentUser) return null;

  const savedPosts = getBookmarkedPosts();

  return (
    <AppLayout>
      <div className="max-w-xl mx-auto" data-testid="saved-page">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Bookmark className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Saved posts</h1>
            <p className="text-sm text-muted-foreground">
              {savedPosts.length} {savedPosts.length === 1 ? "post" : "posts"} saved
            </p>
          </div>
        </div>

        {savedPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-card border border-card-border rounded-2xl">
            <Bookmark className="w-12 h-12 text-muted-foreground/30 mb-4" />
            <h3 className="font-semibold text-foreground mb-1">No saved posts yet</h3>
            <p className="text-sm text-muted-foreground mb-5 max-w-xs">
              Tap the bookmark icon on any post to save it here for later.
            </p>
            <Link href="/">
              <Button variant="outline" size="sm">Browse the feed</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {savedPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                comments={getCommentsByPost(post.id)}
              />
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
