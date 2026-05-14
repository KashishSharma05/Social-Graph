import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { usePosts } from "@/hooks/usePosts";
import { AppLayout } from "@/components/layout/AppLayout";
import { StoriesRow } from "@/components/stories/StoriesRow";
import { PostCard } from "@/components/posts/PostCard";
import { SuggestedUsers } from "@/components/users/SuggestedUsers";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export default function Feed() {
  const [, setLocation] = useLocation();
  const { currentUser } = useAuth();
  const { posts, comments } = usePosts();

  useEffect(() => {
    if (!currentUser) setLocation("/login");
  }, [currentUser]);

  if (!currentUser) return null;

  return (
    <AppLayout rightPanel={<SuggestedUsers />}>
      <div className="space-y-5" data-testid="feed-page">
        {/* Stories */}
        <div className="bg-card border border-card-border rounded-2xl p-4">
          <StoriesRow />
        </div>

        {/* Posts feed */}
        <motion.div
          className="space-y-4"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07 } },
          }}
        >
          {posts.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="font-medium">No posts yet</p>
              <p className="text-sm mt-1">Follow people or create your first post.</p>
            </div>
          ) : (
            posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                comments={comments.filter((c) => c.postId === post.id)}
              />
            ))
          )}
        </motion.div>
      </div>
    </AppLayout>
  );
}
