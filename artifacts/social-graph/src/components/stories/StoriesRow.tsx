import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Story } from "@/data/mockData";
import { useUsers } from "@/hooks/useUsers";
import { usePosts } from "@/hooks/usePosts";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import { StoryOverlay } from "./StoryOverlay";
import { PlusCircle } from "lucide-react";

export function StoriesRow() {
  const { stories, markStorySeen } = usePosts();
  const { getUserById } = useUsers();
  const { currentUser } = useAuth();
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleOpenStory = (story: Story, index: number) => {
    setActiveStory(story);
    setActiveIndex(index);
    markStorySeen(story.id);
  };

  const handleNext = () => {
    if (activeIndex < stories.length - 1) {
      const next = stories[activeIndex + 1];
      setActiveStory(next);
      setActiveIndex(activeIndex + 1);
      markStorySeen(next.id);
    } else {
      setActiveStory(null);
    }
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      const prev = stories[activeIndex - 1];
      setActiveStory(prev);
      setActiveIndex(activeIndex - 1);
    }
  };

  return (
    <>
      <div className="flex items-start gap-4 overflow-x-auto pb-2 scrollbar-hide" data-testid="stories-row">
        {/* Add your story */}
        {currentUser && (
          <div className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer group" data-testid="add-story">
            <div className="relative">
              <div className="w-14 h-14 rounded-full bg-primary/10 border-2 border-dashed border-primary/40 flex items-center justify-center group-hover:border-primary transition-colors">
                <Avatar className="w-11 h-11">
                  <AvatarImage src={currentUser.avatarUrl} />
                  <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
                </Avatar>
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                <PlusCircle className="w-3.5 h-3.5 text-primary-foreground" />
              </div>
            </div>
            <span className="text-xs text-muted-foreground truncate w-14 text-center">Your story</span>
          </div>
        )}

        {/* Stories */}
        {stories.map((story, index) => {
          const user = getUserById(story.userId);
          if (!user) return null;
          return (
            <button
              key={story.id}
              data-testid={`story-${story.id}`}
              onClick={() => handleOpenStory(story, index)}
              className="flex flex-col items-center gap-1.5 flex-shrink-0 focus:outline-none"
            >
              <div
                className={cn(
                  "w-14 h-14 rounded-full p-[2px]",
                  story.seen
                    ? "bg-muted"
                    : "bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500"
                )}
              >
                <div className="w-full h-full rounded-full overflow-hidden border-2 border-background">
                  <Avatar className="w-full h-full">
                    <AvatarImage src={user.avatarUrl} alt={user.name} className="object-cover" />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                </div>
              </div>
              <span className={cn("text-xs truncate w-14 text-center", story.seen ? "text-muted-foreground" : "text-foreground font-medium")}>
                {user.username}
              </span>
            </button>
          );
        })}
      </div>

      {activeStory && (
        <StoryOverlay
          story={activeStory}
          onClose={() => setActiveStory(null)}
          onNext={handleNext}
          onPrev={handlePrev}
          hasPrev={activeIndex > 0}
          hasNext={activeIndex < stories.length - 1}
        />
      )}
    </>
  );
}
