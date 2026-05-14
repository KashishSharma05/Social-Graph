import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { usePosts } from "@/hooks/usePosts";
import { useUsers } from "@/hooks/useUsers";
import { AppLayout } from "@/components/layout/AppLayout";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Explore() {
  const [, setLocation] = useLocation();
  const { currentUser } = useAuth();
  const { posts } = usePosts();
  const { users } = useUsers();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!currentUser) setLocation("/login");
  }, [currentUser]);

  if (!currentUser) return null;

  const filteredPosts = query
    ? posts.filter(
        (p) =>
          p.caption.toLowerCase().includes(query.toLowerCase()) ||
          p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
          users.find((u) => u.id === p.userId)?.username.toLowerCase().includes(query.toLowerCase())
      )
    : posts;

  const filteredUsers = query
    ? users.filter(
        (u) =>
          u.name.toLowerCase().includes(query.toLowerCase()) ||
          u.username.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <AppLayout>
      <div className="space-y-5 max-w-3xl mx-auto" data-testid="explore-page">
        {/* Search bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <Input
            data-testid="input-search"
            placeholder="Search posts, users, or tags..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 h-11 bg-card border-card-border rounded-2xl text-sm"
          />
        </div>

        {/* User results when searching */}
        {filteredUsers.length > 0 && (
          <div className="bg-card border border-card-border rounded-2xl p-4 space-y-2" data-testid="user-results">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">People</p>
            {filteredUsers.map((user) => (
              <Link key={user.id} href={`/profile/${user.username}`}>
                <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-accent transition-colors cursor-pointer" data-testid={`user-result-${user.id}`}>
                  <Avatar className="w-9 h-9">
                    <AvatarImage src={user.avatarUrl} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{user.name}</p>
                    <p className="text-xs text-muted-foreground">@{user.username}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Posts grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="font-medium">No results found</p>
            <p className="text-sm mt-1">Try a different search term.</p>
          </div>
        ) : (
          <>
            {query && (
              <p className="text-sm text-muted-foreground">
                {filteredPosts.length} post{filteredPosts.length !== 1 ? "s" : ""} found
              </p>
            )}
            <div className="grid grid-cols-3 gap-1 md:gap-2" data-testid="explore-grid">
              {filteredPosts.map((post, i) => (
                <Link key={post.id} href={`/post/${post.id}`}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.03, duration: 0.25 }}
                    className={cn(
                      "relative aspect-square overflow-hidden rounded-lg cursor-pointer group",
                      // Make some posts span 2 columns for variety
                      i === 0 || i === 7 || i === 14 ? "col-span-1 row-span-1" : ""
                    )}
                    data-testid={`explore-post-${post.id}`}
                  >
                    <img
                      src={post.imageUrl}
                      alt={post.caption}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-200 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-4 text-white text-sm font-semibold">
                        <span>♥ {post.likesCount}</span>
                        <span>✦ {post.commentsCount}</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}
