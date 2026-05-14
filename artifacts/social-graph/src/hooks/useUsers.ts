import { useState } from "react";
import { User, MOCK_USERS } from "@/data/mockData";

// Global mutable user state
let globalUsers: User[] = [...MOCK_USERS];
let userSubscribers: (() => void)[] = [];

function notifyUserSubscribers() {
  userSubscribers.forEach((fn) => fn());
}

export function useUsers() {
  const [, forceUpdate] = useState(0);

  const rerender = () => forceUpdate((n) => n + 1);
  if (!userSubscribers.includes(rerender)) {
    userSubscribers.push(rerender);
  }

  const users = globalUsers;

  const getUserById = (id: string) => users.find((u) => u.id === id);

  const getUserByUsername = (username: string) =>
    users.find((u) => u.username === username);

  const toggleFollow = (userId: string) => {
    globalUsers = globalUsers.map((u) => {
      if (u.id !== userId) return u;
      return {
        ...u,
        isFollowing: !u.isFollowing,
        followersCount: u.isFollowing ? u.followersCount - 1 : u.followersCount + 1,
      };
    });
    notifyUserSubscribers();
  };

  const getSuggestedUsers = () => users.filter((u) => !u.isFollowing).slice(0, 5);

  const getFollowedUsers = () => users.filter((u) => u.isFollowing);

  return {
    users,
    getUserById,
    getUserByUsername,
    toggleFollow,
    getSuggestedUsers,
    getFollowedUsers,
  };
}
