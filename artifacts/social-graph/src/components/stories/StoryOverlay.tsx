import { useState, useEffect } from "react";
import { Story } from "@/data/mockData";
import { useUsers } from "@/hooks/useUsers";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatRelativeTime } from "@/lib/utils";

interface StoryOverlayProps {
  story: Story;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export function StoryOverlay({ story, onClose, onNext, onPrev, hasPrev, hasNext }: StoryOverlayProps) {
  const { getUserById } = useUsers();
  const [progress, setProgress] = useState(0);
  const user = getUserById(story.userId);

  // Auto-advance after 5 seconds
  useEffect(() => {
    setProgress(0);
    const startTime = Date.now();
    const duration = 5000;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(interval);
        if (hasNext) onNext();
        else onClose();
      }
    }, 50);

    return () => clearInterval(interval);
  }, [story.id]);

  if (!user) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black flex items-center justify-center"
        data-testid="story-overlay"
      >
        {/* Story image */}
        <div className="relative w-full max-w-sm h-full max-h-[100dvh] overflow-hidden">
          <img
            src={story.imageUrl}
            alt="Story"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/40" />

          {/* Progress bar */}
          <div className="absolute top-3 left-4 right-4 z-10">
            <div className="h-0.5 bg-white/30 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Header */}
          <div className="absolute top-8 left-4 right-4 flex items-center justify-between z-10">
            <div className="flex items-center gap-2.5">
              <Avatar className="w-9 h-9 ring-2 ring-white/60">
                <AvatarImage src={user.avatarUrl} />
                <AvatarFallback>{user.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-white text-sm font-semibold leading-none">{user.name}</p>
                <p className="text-white/70 text-xs mt-0.5">3h ago</p>
              </div>
            </div>
            <button
              data-testid="btn-close-story"
              onClick={onClose}
              className="p-1.5 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Prev / Next touch zones */}
          <button
            data-testid="btn-story-prev"
            onClick={onPrev}
            disabled={!hasPrev}
            className="absolute left-0 top-0 bottom-0 w-1/3 z-10 flex items-center justify-start pl-2 disabled:opacity-0"
          >
            {hasPrev && (
              <div className="p-1.5 rounded-full bg-black/30 text-white">
                <ChevronLeft className="w-5 h-5" />
              </div>
            )}
          </button>
          <button
            data-testid="btn-story-next"
            onClick={onNext}
            className="absolute right-0 top-0 bottom-0 w-1/3 z-10 flex items-center justify-end pr-2"
          >
            {hasNext && (
              <div className="p-1.5 rounded-full bg-black/30 text-white">
                <ChevronRight className="w-5 h-5" />
              </div>
            )}
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
