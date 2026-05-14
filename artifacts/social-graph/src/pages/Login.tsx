import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DEMO_USER, MOCK_USERS } from "@/data/mockData";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [, setLocation] = useLocation();
  const { login } = useAuth();
  const { toast } = useToast();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    const u = username.trim() || DEMO_USER.username;
    login(u);
    toast({ title: "Welcome back!", description: `Logged in as @${u}` });
    setLocation("/");
    setLoading(false);
  };

  const handleQuickLogin = async (username: string) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    login(username);
    toast({ title: "Welcome back!", description: `Logged in as @${username}` });
    setLocation("/");
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Left panel — brand visual */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="hidden md:flex flex-col items-center justify-center flex-1 bg-gradient-to-br from-primary via-violet-600 to-fuchsia-600 p-12 text-white"
      >
        <div className="max-w-sm text-center">
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
            <svg viewBox="0 0 24 24" fill="none" className="w-9 h-9 text-white" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="3" />
              <path d="M6.3 6.3a8 8 0 0 1 11.4 0" />
              <path d="M17.7 17.7a8 8 0 0 1-11.4 0" />
              <path d="M3 12h2M19 12h2M12 3v2M12 19v2" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-3 tracking-tight">Social Graph</h1>
          <p className="text-white/80 text-lg leading-relaxed">
            Share your world. Connect with people who see it the same way.
          </p>
        </div>
      </motion.div>

      {/* Right panel — login form */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center justify-center flex-1 px-6 py-12"
      >
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="flex items-center justify-center gap-2 mb-8 md:hidden">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-primary-foreground" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="3" />
                <path d="M6.3 6.3a8 8 0 0 1 11.4 0" />
                <path d="M17.7 17.7a8 8 0 0 1-11.4 0" />
                <path d="M3 12h2M19 12h2M12 3v2M12 19v2" />
              </svg>
            </div>
            <span className="text-xl font-bold">Social Graph</span>
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-1">Sign in</h2>
          <p className="text-muted-foreground text-sm mb-6">Welcome back. Good to see you.</p>

          <form onSubmit={handleLogin} className="space-y-4" data-testid="login-form">
            <div className="space-y-1.5">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                data-testid="input-username"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="/forgot-password">
                  <span className="text-xs text-primary hover:underline cursor-pointer font-medium" data-testid="link-forgot-password">
                    Forgot password?
                  </span>
                </Link>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  data-testid="input-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Any password works (demo)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <Button
              data-testid="btn-login"
              type="submit"
              className="w-full"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          {/* Quick login */}
          <div className="mt-6">
            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Quick demo login</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {MOCK_USERS.slice(0, 4).map((user) => (
                <button
                  key={user.id}
                  data-testid={`quick-login-${user.username}`}
                  onClick={() => handleQuickLogin(user.username)}
                  disabled={loading}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border hover:bg-accent hover:border-primary/30 transition-all text-left disabled:opacity-50"
                >
                  <div className="relative flex-shrink-0">
                    <img src={user.avatarUrl} alt={user.name} className="w-7 h-7 rounded-full object-cover" />
                    {user.isOnline && (
                      <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-green-500 ring-1 ring-background" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">{user.username}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{user.name}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/signup">
              <span className="text-primary font-semibold hover:underline cursor-pointer" data-testid="link-signup">
                Sign up
              </span>
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
