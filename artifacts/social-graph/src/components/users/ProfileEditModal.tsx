import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Link as LinkIcon, Camera } from "lucide-react";

interface ProfileEditModalProps {
  open: boolean;
  onClose: () => void;
}

const AVATAR_OPTIONS = [
  "https://i.pravatar.cc/150?u=jordan1",
  "https://i.pravatar.cc/150?u=jordan2",
  "https://i.pravatar.cc/150?u=jordan3",
  "https://i.pravatar.cc/150?u=jordan4",
  "https://i.pravatar.cc/150?u=jordan5",
  "https://i.pravatar.cc/150?u=jordan6",
];

export function ProfileEditModal({ open, onClose }: ProfileEditModalProps) {
  const { currentUser, updateUser } = useAuth();
  const { toast } = useToast();

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [website, setWebsite] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);

  useEffect(() => {
    if (currentUser && open) {
      setName(currentUser.name ?? "");
      setBio(currentUser.bio ?? "");
      setLocation((currentUser as { location?: string }).location ?? "");
      setWebsite((currentUser as { website?: string }).website ?? "");
      setAvatarUrl(currentUser.avatarUrl ?? "");
    }
  }, [currentUser, open]);

  const handleSave = () => {
    if (!name.trim()) return;
    updateUser({ name: name.trim(), bio: bio.trim(), avatarUrl, location, website } as Parameters<typeof updateUser>[0]);
    toast({ title: "Profile updated", description: "Your changes are saved." });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* Avatar */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              <Avatar className="w-20 h-20">
                <AvatarImage src={avatarUrl} />
                <AvatarFallback className="text-2xl">{name[0]}</AvatarFallback>
              </Avatar>
              <button
                onClick={() => setShowAvatarPicker((p) => !p)}
                className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md hover:bg-primary/90 transition-colors"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>
            {showAvatarPicker && (
              <div className="flex gap-2 flex-wrap justify-center">
                {AVATAR_OPTIONS.map((url) => (
                  <button
                    key={url}
                    onClick={() => { setAvatarUrl(url); setShowAvatarPicker(false); }}
                    className={`rounded-full ring-2 transition-all ${avatarUrl === url ? "ring-primary scale-110" : "ring-transparent hover:ring-primary/50"}`}
                  >
                    <img src={url} alt="avatar option" className="w-10 h-10 rounded-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Name */}
          <div className="space-y-1.5">
            <Label htmlFor="edit-name">Display name</Label>
            <Input
              id="edit-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </div>

          {/* Bio */}
          <div className="space-y-1.5">
            <Label htmlFor="edit-bio">Bio</Label>
            <textarea
              id="edit-bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell people a bit about yourself..."
              rows={3}
              maxLength={160}
              className="w-full resize-none rounded-xl border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <p className="text-xs text-muted-foreground text-right">{bio.length}/160</p>
          </div>

          {/* Location */}
          <div className="space-y-1.5">
            <Label htmlFor="edit-location" className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Location
            </Label>
            <Input
              id="edit-location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City, Country"
            />
          </div>

          {/* Website */}
          <div className="space-y-1.5">
            <Label htmlFor="edit-website" className="flex items-center gap-1.5">
              <LinkIcon className="w-3.5 h-3.5" /> Website
            </Label>
            <Input
              id="edit-website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="yoursite.com"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} disabled={!name.trim()}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
