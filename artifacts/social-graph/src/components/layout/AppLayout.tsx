import { ReactNode, useState } from "react";
import { Sidebar, MobileNav } from "./Sidebar";
import { CreatePostModal } from "@/components/posts/CreatePostModal";

interface AppLayoutProps {
  children: ReactNode;
  rightPanel?: ReactNode;
  fullWidth?: boolean;
}

export function AppLayout({ children, rightPanel, fullWidth }: AppLayoutProps) {
  const [showCreatePost, setShowCreatePost] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar onCreatePost={() => setShowCreatePost(true)} />
      <MobileNav onCreatePost={() => setShowCreatePost(true)} />

      {/* Main content area */}
      <div className={`md:pl-64 pb-20 md:pb-0 ${fullWidth ? "" : ""}`}>
        <div className={`mx-auto ${fullWidth ? "max-w-full" : "max-w-6xl"} px-4 md:px-6`}>
          {rightPanel ? (
            <div className="flex gap-8 pt-6">
              <div className="flex-1 min-w-0 max-w-2xl">{children}</div>
              <div className="w-80 hidden lg:block flex-shrink-0">{rightPanel}</div>
            </div>
          ) : (
            <div className="pt-4 md:pt-6">{children}</div>
          )}
        </div>
      </div>

      <CreatePostModal open={showCreatePost} onClose={() => setShowCreatePost(false)} />
    </div>
  );
}
