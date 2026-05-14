import { UserCard } from "./UserCard";
import { useUsers } from "@/hooks/useUsers";

export function SuggestedUsers() {
  const { getSuggestedUsers } = useUsers();
  const suggested = getSuggestedUsers();

  if (suggested.length === 0) return null;

  return (
    <div className="bg-card border border-card-border rounded-2xl p-4" data-testid="suggested-users">
      <h3 className="text-sm font-semibold text-foreground mb-3">Suggested for you</h3>
      <div className="space-y-0.5">
        {suggested.slice(0, 5).map((user) => (
          <UserCard key={user.id} user={user} compact />
        ))}
      </div>
    </div>
  );
}
