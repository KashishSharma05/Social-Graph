import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { usePosts } from "@/hooks/usePosts";
import { useToast } from "@/hooks/use-toast";
import { ImageIcon, RefreshCw } from "lucide-react";

interface CreatePostModalProps {
  open: boolean;
  onClose: () => void;
}

export function CreatePostModal({ open, onClose }: CreatePostModalProps) {
  const { currentUser } = useAuth();
  const { createPost } = usePosts();
  const { toast } = useToast();
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [tags, setTags] = useState("");
  const [previewSeed, setPreviewSeed] = useState(() => Math.floor(Math.random() * 1000));
  const [submitting, setSubmitting] = useState(false);

  const handleRandomImage = () => {
    setPreviewSeed(Math.floor(Math.random() * 1000));
    setImageUrl("");
  };

  const effectiveImageUrl = imageUrl || `https://picsum.photos/seed/${previewSeed}/600/600`;

  const handleSubmit = async () => {
    if (!currentUser) return;
    if (!caption.trim()) {
      toast({ title: "Caption required", description: "Add a caption to your post.", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 500)); // simulate async
    const tagList = tags
      .split(",")
      .map((t) => t.trim().replace(/^#/, ""))
      .filter(Boolean);
    createPost(currentUser.id, caption.trim(), effectiveImageUrl, tagList);
    toast({ title: "Post shared!", description: "Your post is now on your feed." });
    setCaption("");
    setImageUrl("");
    setTags("");
    setPreviewSeed(Math.floor(Math.random() * 1000));
    setSubmitting(false);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg" data-testid="create-post-modal">
        <DialogHeader>
          <DialogTitle className="text-center text-base font-semibold">Create Post</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Image preview */}
          <div className="relative aspect-square rounded-xl overflow-hidden bg-muted">
            <img
              src={effectiveImageUrl}
              alt="Post preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${previewSeed}/600/600`;
              }}
            />
            <button
              data-testid="btn-random-image"
              onClick={handleRandomImage}
              className="absolute bottom-3 right-3 bg-black/60 text-white rounded-full p-2 hover:bg-black/80 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {/* Image URL input */}
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground flex items-center gap-1.5">
              <ImageIcon className="w-3.5 h-3.5" />
              Image URL (optional — leave blank for random)
            </Label>
            <Input
              data-testid="input-image-url"
              placeholder="https://example.com/image.jpg"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="text-sm"
            />
          </div>

          {/* Caption */}
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Caption</Label>
            <Textarea
              data-testid="input-caption"
              placeholder="Write a caption..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows={3}
              className="resize-none text-sm"
            />
            <p className="text-xs text-muted-foreground text-right">{caption.length}/2200</p>
          </div>

          {/* Tags */}
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Tags (comma-separated)</Label>
            <Input
              data-testid="input-tags"
              placeholder="photography, travel, nature"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="text-sm"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <Button
              data-testid="btn-cancel-post"
              variant="outline"
              className="flex-1"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              data-testid="btn-submit-post"
              className="flex-1"
              onClick={handleSubmit}
              disabled={submitting || !caption.trim()}
            >
              {submitting ? "Sharing..." : "Share Post"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
