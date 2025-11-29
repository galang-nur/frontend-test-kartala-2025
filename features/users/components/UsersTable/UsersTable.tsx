"use client";

import Link from "next/link";
import { Building2, MapPin, Mail } from "lucide-react";
import type { User } from "../../types";

interface UsersTableProps {
  users: User[];
}

export function UsersTable({ users }: UsersTableProps) {
  if (users.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
          <svg
            className="w-8 h-8 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
        </div>
        <p className="text-slate-600 text-lg font-medium">No users found</p>
        <p className="text-slate-500 text-sm mt-1">Try adjusting your search</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden border border-slate-200 rounded-xl">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider"
              >
                No
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider"
              >
                Name
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider"
              >
                Email
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider"
              >
                City
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider"
              >
                Company
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {users.map((user, index) => (
              <tr
                key={user.id}
                className="hover:bg-blue-50 transition-colors duration-150"
              >
                <td className="px-6 py-5 whitespace-nowrap text-sm text-slate-500">
                  {index + 1}
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <Link href={`/users/${user.id}`} className="block group">
                    <div className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {user.name}
                    </div>
                    <div className="text-sm text-slate-500">
                      @{user.username}
                    </div>
                  </Link>
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <Link
                    href={`/users/${user.id}`}
                    className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-colors group"
                  >
                    <Mail className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
                    <span className="text-sm">{user.email}</span>
                  </Link>
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <Link
                    href={`/users/${user.id}`}
                    className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-colors group"
                  >
                    <MapPin className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
                    <span className="text-sm">{user.address.city}</span>
                  </Link>
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <Link
                    href={`/users/${user.id}`}
                    className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-colors group"
                  >
                    <Building2 className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
                    <span className="text-sm font-medium">
                      {user.company.name}
                    </span>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
