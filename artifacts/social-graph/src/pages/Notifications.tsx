import { useEffect, useState } from "react";
import { useLocation, Link } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MOCK_NOTIFICATIONS } from "@/data/mockData";
import { useUsers } from "@/hooks/useUsers";
import { formatRelativeTime, cn } from "@/lib/utils";
import { Heart, MessageCircle, UserPlus, Bell } from "lucide-react";
import { motion } from "framer-motion";

const ICON_MAP = {
  like: { Icon: Heart, className: "bg-rose-100 text-rose-500 dark:bg-rose-950/30" },
  comment: { Icon: MessageCircle, className: "bg-primary/10 text-primary" },
  follow: { Icon: UserPlus, className: "bg-violet-100 text-violet-500 dark:bg-violet-950/30" },
};

export default function Notifications() {
  const [, setLocation] = useLocation();
  const { currentUser } = useAuth();
  const { getUserById } = useUsers();
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  useEffect(() => {
    if (!currentUser) setLocation("/login");
  }, [currentUser]);

  useEffect(() => {
    // Mark all as read after 1 second
    const timer = setTimeout(() => {
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!currentUser) return null;

  const unread = notifications.filter((n) => !n.isRead);
  const read = notifications.filter((n) => n.isRead);

  const renderNotification = (n: typeof notifications[0], index: number) => {
    const fromUser = getUserById(n.fromUserId);
    const { Icon, className } = ICON_MAP[n.type];

    return (
      <motion.div
        key={n.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.04 }}
        className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors",
          n.isRead ? "hover:bg-accent/50" : "bg-primary/5 hover:bg-primary/8"
        )}
        data-testid={`notification-${n.id}`}
      >
        {/* User avatar with type icon overlay */}
        <div className="relative flex-shrink-0">
          <Avatar className="w-10 h-10">
            <AvatarImage src={fromUser?.avatarUrl} />
            <AvatarFallback>{fromUser?.name[0]}</AvatarFallback>
          </Avatar>
          <div className={cn("absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center", className)}>
            <Icon className="w-2.5 h-2.5" />
          </div>
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className="text-sm text-foreground leading-snug">{n.text}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{formatRelativeTime(n.createdAt)}</p>
        </div>

        {/* Unread dot */}
        {!n.isRead && (
          <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
        )}
      </motion.div>
    );
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto" data-testid="notifications-page">
        <h1 className="text-xl font-bold text-foreground mb-4">Notifications</h1>

        {notifications.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="font-medium">All caught up</p>
            <p className="text-sm mt-1">No new notifications.</p>
          </div>
        ) : (
          <div className="bg-card border border-card-border rounded-2xl overflow-hidden">
            {unread.length > 0 && (
              <div>
                <div className="px-4 py-2.5 border-b border-border">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    New ({unread.length})
                  </p>
                </div>
                <div className="divide-y divide-border/40">
                  {unread.map((n, i) => renderNotification(n, i))}
                </div>
              </div>
            )}

            {read.length > 0 && (
              <div className={unread.length > 0 ? "border-t border-border" : ""}>
                {unread.length > 0 && (
                  <div className="px-4 py-2.5 border-b border-border">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Earlier
                    </p>
                  </div>
                )}
                <div className="divide-y divide-border/40">
                  {read.map((n, i) => renderNotification(n, unread.length + i))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
