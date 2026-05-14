import { Link, useLocation } from "wouter";
import { Home, Compass, Bell, User, PlusSquare, LogOut, Search, MessageCircle, Bookmark, Sun, Moon } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { MOCK_NOTIFICATIONS } from "@/data/mockData";

interface SidebarProps {
  onCreatePost: () => void;
}

export function Sidebar({ onCreatePost }: SidebarProps) {
  const [location] = useLocation();
  const { currentUser, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { toast } = useToast();

  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.isRead).length;

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/explore", icon: Compass, label: "Explore" },
    { href: "/messages", icon: MessageCircle, label: "Messages" },
    { href: "/notifications", icon: Bell, label: "Notifications", badge: unreadCount },
    { href: "/saved", icon: Bookmark, label: "Saved" },
    { href: currentUser ? `/profile/${currentUser.username}` : "/login", icon: User, label: "Profile" },
  ];

  const handleLogout = () => {
    logout();
    toast({ title: "Logged out", description: "See you next time!" });
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-sidebar border-r border-sidebar-border flex flex-col py-6 px-4 z-30 hidden md:flex">
      {/* Logo */}
      <Link href="/">
        <div className="flex items-center gap-2.5 px-2 mb-8 cursor-pointer group" data-testid="logo">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="none" className="w-4.5 h-4.5 text-primary-foreground" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="3" />
              <path d="M6.3 6.3a8 8 0 0 1 11.4 0" />
              <path d="M17.7 17.7a8 8 0 0 1-11.4 0" />
              <path d="M3 12h2M19 12h2M12 3v2M12 19v2" />
            </svg>
          </div>
          <span className="text-lg font-bold text-sidebar-foreground tracking-tight group-hover:text-primary transition-colors">
            Social Graph
          </span>
        </div>
      </Link>

      {/* Nav */}
      <nav className="flex-1 space-y-1" data-testid="main-nav">
        {navItems.map(({ href, icon: Icon, label, badge }) => {
          const isActive = location === href || (href !== "/" && location.startsWith(href));
          return (
            <Link key={href} href={href}>
              <div
                data-testid={`nav-${label.toLowerCase()}`}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 cursor-pointer relative",
                  isActive
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm font-medium">{label}</span>
                {badge ? (
                  <span className="ml-auto bg-destructive text-destructive-foreground text-xs font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1">
                    {badge}
                  </span>
                ) : null}
              </div>
            </Link>
          );
        })}

        {/* Create Post */}
        <button
          data-testid="btn-create-post"
          onClick={onCreatePost}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground cursor-pointer"
        >
          <PlusSquare className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-medium">Create Post</span>
        </button>
      </nav>

      {/* Dark mode toggle */}
      <button
        data-testid="btn-theme-toggle"
        onClick={toggleTheme}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-150 mb-2"
      >
        {isDark ? <Sun className="w-5 h-5 flex-shrink-0" /> : <Moon className="w-5 h-5 flex-shrink-0" />}
        <span className="text-sm font-medium">{isDark ? "Light mode" : "Dark mode"}</span>
      </button>

      {/* User profile footer */}
      {currentUser && (
        <div className="border-t border-sidebar-border pt-4">
          <Link href={`/profile/${currentUser.username}`}>
            <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-sidebar-accent cursor-pointer transition-colors" data-testid="sidebar-user">
              <div className="relative">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
                  <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
                </Avatar>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 ring-2 ring-card" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-sidebar-foreground truncate">{currentUser.name}</p>
                <p className="text-xs text-muted-foreground truncate">@{currentUser.username}</p>
              </div>
            </div>
          </Link>
          <button
            data-testid="btn-logout"
            onClick={handleLogout}
            className="mt-1 w-full flex items-center gap-3 px-3 py-2 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-150 text-sm"
          >
            <LogOut className="w-4 h-4" />
            <span>Log out</span>
          </button>
        </div>
      )}
    </aside>
  );
}

// Mobile bottom tab bar
export function MobileNav({ onCreatePost }: { onCreatePost: () => void }) {
  const [location] = useLocation();
  const { currentUser } = useAuth();
  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.isRead).length;

  const tabs = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/explore", icon: Search, label: "Explore" },
    { href: "/messages", icon: MessageCircle, label: "Messages" },
    { href: "/notifications", icon: Bell, label: "Alerts", badge: unreadCount },
    { href: currentUser ? `/profile/${currentUser.username}` : "/login", icon: User, label: "Profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-30 md:hidden flex items-center justify-around px-1 py-2">
      {tabs.slice(0, 2).map(({ href, icon: Icon, label }) => {
        const isActive = location === href || (href !== "/" && location.startsWith(href));
        return (
          <Link key={href} href={href}>
            <button
              data-testid={`mobile-nav-${label.toLowerCase()}`}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{label}</span>
            </button>
          </Link>
        );
      })}

      {/* Center create button */}
      <button
        data-testid="mobile-btn-create"
        onClick={onCreatePost}
        className="flex flex-col items-center gap-0.5 px-2 py-1"
      >
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-md shadow-primary/30">
          <PlusSquare className="w-5 h-5 text-primary-foreground" />
        </div>
      </button>

      {tabs.slice(2).map(({ href, icon: Icon, label, badge }) => {
        const isActive = location === href || (href !== "/" && location.startsWith(href));
        return (
          <Link key={href} href={href}>
            <button
              data-testid={`mobile-nav-${label.toLowerCase()}`}
              className={cn(
                "relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{label}</span>
              {badge ? (
                <span className="absolute top-0.5 right-1 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-[9px] font-bold flex items-center justify-center">
                  {badge > 9 ? "9+" : badge}
                </span>
              ) : null}
            </button>
          </Link>
        );
      })}
    </nav>
  );
}
