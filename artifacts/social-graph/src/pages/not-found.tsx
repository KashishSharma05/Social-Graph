import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center px-6">
      <div className="space-y-4">
        <p className="text-7xl font-black text-primary/20">404</p>
        <h1 className="text-2xl font-bold text-foreground">Page not found</h1>
        <p className="text-muted-foreground">The page you're looking for doesn't exist.</p>
        <Link href="/">
          <Button className="mt-2" data-testid="btn-go-home">Go home</Button>
        </Link>
      </div>
    </div>
  );
}
