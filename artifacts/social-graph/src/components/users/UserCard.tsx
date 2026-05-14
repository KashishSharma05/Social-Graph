import { Link } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { User } from "@/data/mockData";
import { useUsers } from "@/hooks/useUsers";
import { useToast } from "@/hooks/use-toast";
import { formatCount } from "@/lib/utils";

interface UserCardProps {
  user: User;
  compact?: boolean;
}

export function UserCard({ user, compact }: UserCardProps) {
  const { toggleFollow } = useUsers();
  const { toast } = useToast();

  const handleFollow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFollow(user.id);
    toast({
      title: user.isFollowing ? `Unfollowed @${user.username}` : `Following @${user.username}`,
      description: user.isFollowing ? undefined : "Their posts will appear in your feed.",
    });
  };

  if (compact) {
    return (
      <div className="flex items-center justify-between gap-3 py-2" data-testid={`user-card-${user.id}`}>
        <Link href={`/profile/${user.username}`}>
          <div className="flex items-center gap-2.5 cursor-pointer group">
            <Avatar className="w-8 h-8">
              <AvatarImage src={user.avatarUrl} alt={user.name} />
              <AvatarFallback>{user.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate max-w-[120px]">
                {user.name}
              </p>
              <p className="text-xs text-muted-foreground">@{user.username}</p>
            </div>
          </div>
        </Link>
        <Button
          data-testid={`btn-follow-${user.id}`}
          size="sm"
          variant={user.isFollowing ? "outline" : "default"}
          onClick={handleFollow}
          className="text-xs h-7 px-3 flex-shrink-0"
        >
          {user.isFollowing ? "Following" : "Follow"}
        </Button>
      </div>
    );
  }

  return (
    <div
      className="bg-card border border-card-border rounded-2xl p-4 hover:shadow-md transition-shadow"
      data-testid={`user-card-${user.id}`}
    >
      <Link href={`/profile/${user.username}`}>
        <div className="flex flex-col items-center text-center cursor-pointer mb-3">
          <Avatar className="w-16 h-16 ring-2 ring-primary/20 mb-2">
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback className="text-lg">{user.name[0]}</AvatarFallback>
          </Avatar>
          <p className="font-semibold text-card-foreground text-sm">{user.name}</p>
          <p className="text-xs text-muted-foreground">@{user.username}</p>
          {user.bio && (
            <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2 leading-snug">{user.bio}</p>
          )}
          <div className="flex gap-4 mt-2">
            <div className="text-center">
              <p className="text-sm font-bold text-card-foreground">{formatCount(user.followersCount)}</p>
              <p className="text-xs text-muted-foreground">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-card-foreground">{formatCount(user.postsCount)}</p>
              <p className="text-xs text-muted-foreground">Posts</p>
            </div>
          </div>
        </div>
      </Link>
      <Button
        data-testid={`btn-follow-${user.id}`}
        className="w-full h-8 text-sm"
        variant={user.isFollowing ? "outline" : "default"}
        onClick={handleFollow}
      >
        {user.isFollowing ? "Following" : "Follow"}
      </Button>
    </div>
  );
}
