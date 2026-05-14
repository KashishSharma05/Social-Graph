import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { useUsers } from "@/hooks/useUsers";
import { AppLayout } from "@/components/layout/AppLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MOCK_CONVERSATIONS, Conversation, ChatMessage } from "@/data/mockData";
import { formatRelativeTime, cn } from "@/lib/utils";
import { Send, Search, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Module-level mutable conversations state
let globalConvs: Conversation[] = MOCK_CONVERSATIONS.map((c) => ({ ...c, messages: [...c.messages] }));
let convSubscribers: (() => void)[] = [];
function notifyConvSubscribers() { convSubscribers.forEach((fn) => fn()); }

export default function Messages() {
  const [, setLocation] = useLocation();
  const { currentUser } = useAuth();
  const { getUserById } = useUsers();
  const [, forceUpdate] = useState(0);
  const rerender = () => forceUpdate((n) => n + 1);
  if (!convSubscribers.includes(rerender)) convSubscribers.push(rerender);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!currentUser) setLocation("/login");
  }, [currentUser]);

  if (!currentUser) return null;

  const conversations = globalConvs;

  const filtered = conversations.filter((c) => {
    const user = getUserById(c.userId);
    return user?.name.toLowerCase().includes(search.toLowerCase()) ||
      user?.username.toLowerCase().includes(search.toLowerCase());
  });

  const selected = conversations.find((c) => c.id === selectedId) ?? null;
  const selectedUser = selected ? getUserById(selected.userId) : null;

  const handleSelectConv = (conv: Conversation) => {
    setSelectedId(conv.id);
    // Mark messages as read
    globalConvs = globalConvs.map((c) =>
      c.id === conv.id
        ? { ...c, messages: c.messages.map((m) => ({ ...m, read: true })) }
        : c
    );
    notifyConvSubscribers();
  };

  const handleSend = () => {
    if (!message.trim() || !selected || !currentUser) return;
    const newMsg: ChatMessage = {
      id: `m${Date.now()}`,
      senderId: currentUser.id,
      text: message.trim(),
      createdAt: new Date().toISOString(),
      read: true,
    };
    globalConvs = globalConvs.map((c) =>
      c.id === selected.id
        ? { ...c, messages: [...c.messages, newMsg], lastMessageAt: newMsg.createdAt }
        : c
    );
    setMessage("");
    notifyConvSubscribers();
  };

  const unreadCount = (conv: Conversation) =>
    conv.messages.filter((m) => !m.read && m.senderId !== currentUser.id).length;

  const lastMessage = (conv: Conversation) => {
    const msgs = conv.messages;
    return msgs[msgs.length - 1] ?? null;
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto" data-testid="messages-page">
        <div className="flex h-[calc(100vh-7rem)] bg-card border border-card-border rounded-2xl overflow-hidden">
          {/* Conversation list */}
          <div className={cn(
            "flex flex-col border-r border-border",
            selected ? "hidden md:flex w-80 flex-shrink-0" : "flex w-full md:w-80 md:flex-shrink-0"
          )}>
            <div className="p-4 border-b border-border">
              <h2 className="font-bold text-lg text-foreground mb-3">Messages</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search conversations..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 h-9 text-sm"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground p-6">
                  <MessageCircle className="w-10 h-10 mb-3 opacity-30" />
                  <p className="text-sm font-medium">No conversations found</p>
                </div>
              ) : (
                filtered.map((conv) => {
                  const user = getUserById(conv.userId);
                  if (!user) return null;
                  const last = lastMessage(conv);
                  const unread = unreadCount(conv);
                  const isSelected = selectedId === conv.id;

                  return (
                    <button
                      key={conv.id}
                      onClick={() => handleSelectConv(conv)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 hover:bg-accent transition-colors text-left",
                        isSelected && "bg-accent"
                      )}
                      data-testid={`conv-${conv.id}`}
                    >
                      <div className="relative flex-shrink-0">
                        <Avatar className="w-11 h-11">
                          <AvatarImage src={user.avatarUrl} alt={user.name} />
                          <AvatarFallback>{user.name[0]}</AvatarFallback>
                        </Avatar>
                        {user.isOnline && (
                          <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 ring-2 ring-card" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className={cn("text-sm truncate", unread > 0 ? "font-bold text-foreground" : "font-medium text-foreground")}>
                            {user.name}
                          </p>
                          <span className="text-xs text-muted-foreground flex-shrink-0 ml-1">
                            {last ? formatRelativeTime(last.createdAt) : ""}
                          </span>
                        </div>
                        <p className={cn("text-xs truncate mt-0.5", unread > 0 ? "text-foreground font-medium" : "text-muted-foreground")}>
                          {last ? (last.senderId === currentUser.id ? `You: ${last.text}` : last.text) : "No messages yet"}
                        </p>
                      </div>
                      {unread > 0 && (
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                          {unread}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Chat window */}
          <div className={cn(
            "flex flex-col flex-1",
            !selected && "hidden md:flex"
          )}>
            {selected && selectedUser ? (
              <>
                {/* Chat header */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
                  <button
                    className="md:hidden p-1.5 rounded-lg hover:bg-accent transition-colors"
                    onClick={() => setSelectedId(null)}
                  >
                    ←
                  </button>
                  <div className="relative">
                    <Avatar className="w-9 h-9">
                      <AvatarImage src={selectedUser.avatarUrl} />
                      <AvatarFallback>{selectedUser.name[0]}</AvatarFallback>
                    </Avatar>
                    {selectedUser.isOnline && (
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 ring-2 ring-card" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">{selectedUser.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {selectedUser.isOnline ? (
                        <span className="text-green-500 font-medium">● Online</span>
                      ) : (
                        `@${selectedUser.username}`
                      )}
                    </p>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  <AnimatePresence initial={false}>
                    {selected.messages.map((msg) => {
                      const isMe = msg.senderId === currentUser.id;
                      return (
                        <motion.div
                          key={msg.id}
                          initial={{ opacity: 0, y: 8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ duration: 0.2 }}
                          className={cn("flex items-end gap-2", isMe ? "justify-end" : "justify-start")}
                        >
                          {!isMe && (
                            <Avatar className="w-7 h-7 flex-shrink-0">
                              <AvatarImage src={selectedUser.avatarUrl} />
                              <AvatarFallback>{selectedUser.name[0]}</AvatarFallback>
                            </Avatar>
                          )}
                          <div
                            className={cn(
                              "max-w-xs md:max-w-sm rounded-2xl px-3.5 py-2 text-sm leading-snug shadow-sm",
                              isMe
                                ? "bg-primary text-primary-foreground rounded-br-sm"
                                : "bg-accent text-accent-foreground rounded-bl-sm"
                            )}
                          >
                            {msg.text}
                            <p className={cn("text-[10px] mt-1 opacity-60 text-right")}>
                              {formatRelativeTime(msg.createdAt)}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>

                {/* Message input */}
                <div className="p-4 border-t border-border">
                  <form
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                    className="flex items-center gap-2"
                  >
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarImage src={currentUser.avatarUrl} />
                      <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
                    </Avatar>
                    <Input
                      placeholder="Write a message..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="flex-1 h-10 rounded-full text-sm"
                      data-testid="input-message"
                    />
                    <Button
                      type="submit"
                      size="icon"
                      className="rounded-full h-10 w-10 flex-shrink-0"
                      disabled={!message.trim()}
                      data-testid="btn-send"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground gap-3">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                  <MessageCircle className="w-8 h-8 opacity-40" />
                </div>
                <p className="font-semibold text-foreground">Your messages</p>
                <p className="text-sm text-center max-w-xs">
                  Select a conversation to start chatting or connect with someone new.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
