"use client";

import { UsersTable } from "../components/UsersTable";
import { UserTableFilter } from "../components/UserTableFilter";
import { useUsers, useUserSearch } from "../hooks";
import { LoadingSpinner, ErrorMessage } from "@/shared/components";
import { User as UserIcon } from "lucide-react";

export function UsersPage() {
  const { data: users, isLoading, error } = useUsers();
  const { search, setSearch } = useUserSearch();

  if (isLoading) {
    return <LoadingSpinner message="Loading users..." />;
  }

  if (error) {
    return (
      <ErrorMessage
        title="Failed to Load Users"
        message={(error as Error).message}
      />
    );
  }

  // Client-side filtering based on search query param
  const filteredUsers =
    users?.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    ) || [];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <UserIcon className="w-8 h-8 text-blue-600" />
              </div>
              <h1 className="text-4xl font-bold text-slate-900">Users Table</h1>
            </div>
            <p className="text-slate-600 text-lg">
              Browse and search through our user by name
            </p>
          </div>

          {/* Search Filter */}
          <UserTableFilter value={search} onChange={setSearch} />

          {/* Users Table */}
          <UsersTable users={filteredUsers} />

          {/* Results Count */}
          {filteredUsers.length > 0 && (
            <div className="mt-8 pt-6 border-t border-slate-200">
              <p className="text-sm text-slate-500 text-center">
                Showing{" "}
                <span className="font-semibold text-slate-900">
                  {filteredUsers.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-900">
                  {users?.length || 0}
                </span>{" "}
                users
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
