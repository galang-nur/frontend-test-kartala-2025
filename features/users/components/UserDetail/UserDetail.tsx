"use client";

import { UserInfoCard } from "./UserInfoCard";
import { UserPostList } from "./UserPostList";
import type { User, Post } from "../../types";

interface UserDetailProps {
  user: User;
  posts: Post[];
}

export function UserDetail({ user, posts }: UserDetailProps) {
  return (
    <div className="space-y-8">
      <UserInfoCard user={user} />
      <UserPostList posts={posts} />
    </div>
  );
}
