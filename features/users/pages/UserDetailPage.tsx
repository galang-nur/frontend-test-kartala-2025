"use client";

import { UserDetail } from "../components/UserDetail";
import { useUser, useUserPosts } from "../hooks";
import { LoadingSpinner, ErrorMessage } from "@/shared/components";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface UserDetailPageProps {
  userId: number;
}

export function UserDetailPage({ userId }: UserDetailPageProps) {
  const {
    data: user,
    isLoading: isLoadingUser,
    error: userError,
  } = useUser(userId);
  const {
    data: posts,
    isLoading: isLoadingPosts,
    error: postsError,
  } = useUserPosts(userId);

  if (isLoadingUser || isLoadingPosts) {
    return <LoadingSpinner message="Loading user details..." />;
  }

  if (userError || !user) {
    return (
      <ErrorMessage
        title="Failed to Load User"
        message={(userError as Error)?.message || "User not found"}
        action={
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-lg shadow-blue-500/30"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Users
          </Link>
        }
      />
    );
  }

  if (postsError) {
    return (
      <ErrorMessage
        title="Failed to Load Posts"
        message={(postsError as Error).message}
      />
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-xl transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Users
        </Link>

        <UserDetail user={user} posts={posts || []} />
      </div>
    </div>
  );
}
