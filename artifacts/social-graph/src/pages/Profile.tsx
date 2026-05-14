import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { usePosts } from "@/hooks/usePosts";
import { useUsers } from "@/hooks/useUsers";
import { AppLayout } from "@/components/layout/AppLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "wouter";
import { formatCount } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Grid3X3, Heart, Bookmark, MapPin, Link as LinkIcon, Settings } from "lucide-react";
import { DEMO_USER } from "@/data/mockData";
import { ProfileEditModal } from "@/components/users/ProfileEditModal";

export default function Profile() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/profile/:username");
  const { currentUser } = useAuth();
  const { posts, getBookmarkedPosts } = usePosts();
  const { getUserByUsername, toggleFollow } = useUsers();
  const { toast } = useToast();
  const [editOpen, setEditOpen] = useState(false);

  useEffect(() => {
    if (!currentUser) setLocation("/login");
  }, [currentUser]);

  if (!currentUser) return null;

  const username = params?.username ?? "";
  const isOwnProfile = username === currentUser.username;

  const profileUser = isOwnProfile
    ? { ...DEMO_USER, ...currentUser }
    : getUserByUsername(username);

  if (!profileUser) {
    return (
      <AppLayout>
        <div className="text-center py-20 text-muted-foreground">
          <p className="font-semibold">User not found</p>
          <p className="text-sm mt-1">@{username} doesn't exist.</p>
        </div>
      </AppLayout>
    );
  }

  const displayPosts = isOwnProfile
    ? posts.filter((p) => p.userId === "u0" || p.userId === currentUser.id)
    : posts.filter((p) => p.userId === profileUser.id);

  const likedPosts = posts.filter((p) => p.isLiked);
  const savedPosts = getBookmarkedPosts();

  const profileLocation = (profileUser as { location?: string }).location;
  const profileWebsite = (profileUser as { website?: string }).website;

  const handleFollow = () => {
    if (!profileUser.id) return;
    toggleFollow(profileUser.id);
    toast({
      title: profileUser.isFollowing
        ? `Unfollowed @${profileUser.username}`
        : `Following @${profileUser.username}`,
    });
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-0" data-testid="profile-page">
        {/* Cover image */}
        <div className="relative h-40 md:h-52 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/30 to-violet-400/30">
          <img
            src={profileUser.coverUrl}
            alt="Cover"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>

        {/* Profile header card */}
        <div className="bg-card border border-card-border rounded-b-2xl px-5 pb-5 -mt-1 pt-0">
          <div className="flex items-end justify-between -translate-y-8 mb-0">
            <div className="ring-4 ring-card rounded-full relative">
              <Avatar className="w-20 h-20 md:w-24 md:h-24" data-testid="profile-avatar">
                <AvatarImage src={profileUser.avatarUrl} alt={profileUser.name} />
                <AvatarFallback className="text-2xl">{profileUser.name[0]}</AvatarFallback>
              </Avatar>
              {(profileUser as { isOnline?: boolean }).isOnline && (
                <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-green-500 ring-2 ring-card" />
              )}
            </div>
            <div className="pb-1 flex items-center gap-2">
              {isOwnProfile ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-sm"
                    data-testid="btn-edit-profile"
                    onClick={() => setEditOpen(true)}
                  >
                    Edit profile
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-8 h-8"
                    data-testid="btn-profile-settings"
                    onClick={() => setEditOpen(true)}
                  >
                    <Settings className="w-4 h-4" />
                  </Button>
                </>
              ) : (
                <Button
                  size="sm"
                  variant={profileUser.isFollowing ? "outline" : "default"}
                  onClick={handleFollow}
                  data-testid="btn-follow-profile"
                  className="text-sm min-w-[90px]"
                >
                  {profileUser.isFollowing ? "Following" : "Follow"}
                </Button>
              )}
            </div>
          </div>

          <div className="-mt-5 space-y-2.5">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-card-foreground leading-tight" data-testid="profile-name">
                  {profileUser.name}
                </h1>
                {(profileUser as { isOnline?: boolean }).isOnline && (
                  <span className="text-xs text-green-500 font-medium">● online</span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">@{profileUser.username}</p>
            </div>

            {profileUser.bio && (
              <p className="text-sm text-card-foreground leading-snug max-w-md" data-testid="profile-bio">
                {profileUser.bio}
              </p>
            )}

            {/* Location + website */}
            {(profileLocation || profileWebsite) && (
              <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                {profileLocation && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {profileLocation}
                  </span>
                )}
                {profileWebsite && (
                  <span className="flex items-center gap-1 text-primary">
                    <LinkIcon className="w-3 h-3" />
                    {profileWebsite}
                  </span>
                )}
              </div>
            )}

            {/* Stats row */}
            <div className="flex gap-5 pt-1">
              <div className="text-center cursor-pointer group" data-testid="stat-posts">
                <p className="text-base font-bold text-card-foreground group-hover:text-primary transition-colors">
                  {formatCount(displayPosts.length || profileUser.postsCount)}
                </p>
                <p className="text-xs text-muted-foreground">Posts</p>
              </div>
              <div className="text-center cursor-pointer group" data-testid="stat-followers">
                <p className="text-base font-bold text-card-foreground group-hover:text-primary transition-colors">
                  {formatCount(profileUser.followersCount)}
                </p>
                <p className="text-xs text-muted-foreground">Followers</p>
              </div>
              <div className="text-center cursor-pointer group" data-testid="stat-following">
                <p className="text-base font-bold text-card-foreground group-hover:text-primary transition-colors">
                  {formatCount(profileUser.followingCount)}
                </p>
                <p className="text-xs text-muted-foreground">Following</p>
              </div>
            </div>
          </div>
        </div>

        {/* Posts tabs */}
        <div className="mt-4">
          <Tabs defaultValue="posts">
            <TabsList className="w-full bg-card border border-card-border rounded-2xl p-1 h-auto">
              <TabsTrigger value="posts" className="flex-1 flex items-center gap-1.5 text-sm" data-testid="tab-posts">
                <Grid3X3 className="w-3.5 h-3.5" />
                Posts
              </TabsTrigger>
              <TabsTrigger value="liked" className="flex-1 flex items-center gap-1.5 text-sm" data-testid="tab-liked">
                <Heart className="w-3.5 h-3.5" />
                Liked
              </TabsTrigger>
              {isOwnProfile && (
                <TabsTrigger value="saved" className="flex-1 flex items-center gap-1.5 text-sm" data-testid="tab-saved">
                  <Bookmark className="w-3.5 h-3.5" />
                  Saved
                </TabsTrigger>
              )}
            </TabsList>

            {/* Posts grid */}
            <TabsContent value="posts" className="mt-4">
              {displayPosts.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground bg-card border border-card-border rounded-2xl">
                  <Grid3X3 className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="font-medium">No posts yet</p>
                  {isOwnProfile && <p className="text-sm mt-1">Share your first moment.</p>}
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-1 md:gap-1.5" data-testid="profile-posts-grid">
                  {displayPosts.map((post, i) => (
                    <Link key={post.id} href={`/post/${post.id}`}>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.04 }}
                        className="aspect-square overflow-hidden rounded-lg cursor-pointer relative group"
                        data-testid={`profile-post-${post.id}`}
                      >
                        <img
                          src={post.imageUrl}
                          alt={post.caption}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 flex items-center gap-2 text-white text-xs font-semibold transition-opacity">
                            <Heart className="w-4 h-4 fill-white" />
                            {post.likesCount}
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Liked grid */}
            <TabsContent value="liked" className="mt-4">
              {likedPosts.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground bg-card border border-card-border rounded-2xl">
                  <Heart className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="font-medium">No liked posts</p>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-1 md:gap-1.5" data-testid="profile-liked-grid">
                  {likedPosts.map((post, i) => (
                    <Link key={post.id} href={`/post/${post.id}`}>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.04 }}
                        className="aspect-square overflow-hidden rounded-lg cursor-pointer relative group"
                        data-testid={`liked-post-${post.id}`}
                      >
                        <img
                          src={post.imageUrl}
                          alt={post.caption}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                          <Heart className="w-6 h-6 text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity fill-rose-400" />
                        </div>
                      </motion.div>
                    </Link>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Saved grid (own profile only) */}
            {isOwnProfile && (
              <TabsContent value="saved" className="mt-4">
                {savedPosts.length === 0 ? (
                  <div className="text-center py-16 text-muted-foreground bg-card border border-card-border rounded-2xl">
                    <Bookmark className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="font-medium">No saved posts</p>
                    <p className="text-sm mt-1">Bookmark posts to save them here.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-1 md:gap-1.5" data-testid="profile-saved-grid">
                    {savedPosts.map((post, i) => (
                      <Link key={post.id} href={`/post/${post.id}`}>
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.04 }}
                          className="aspect-square overflow-hidden rounded-lg cursor-pointer relative group"
                        >
                          <img
                            src={post.imageUrl}
                            alt={post.caption}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                            <Bookmark className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity fill-white" />
                          </div>
                        </motion.div>
                      </Link>
                    ))}
                  </div>
                )}
              </TabsContent>
            )}
          </Tabs>
        </div>
      </div>

      <ProfileEditModal open={editOpen} onClose={() => setEditOpen(false)} />
    </AppLayout>
  );
}
