"use client";

import { FileText } from "lucide-react";
import type { Post } from "../../types";

interface UserPostListProps {
  posts: Post[];
}

export function UserPostList({ posts }: UserPostListProps) {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="p-6 lg:p-8">
        <div className="flex items-center gap-3 mb-6 lg:mb-8">
          <div className="p-2 bg-blue-100 rounded-lg">
            <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900">
            Posts <span className="text-slate-500">({posts.length})</span>
          </h2>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-12 sm:py-16">
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-slate-100 mb-4">
              <FileText className="w-6 h-6 sm:w-8 sm:h-8 text-slate-400" />
            </div>
            <p className="text-slate-600 text-base sm:text-lg font-medium">
              No posts available
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Desktop Table */}
            <div className="hidden lg:block overflow-hidden border border-slate-200 rounded-xl">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider w-20">
                        <div className="flex items-center gap-2">No</div>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Title
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Content
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {posts.map((post, index) => (
                      <tr
                        key={post.id}
                        className="hover:bg-slate-50 transition-colors"
                      >
                        <td className="px-6 py-5 whitespace-nowrap text-sm font-medium text-slate-500 text-center">
                          {index + 1}
                        </td>
                        <td className="px-6 py-5">
                          <div className="font-semibold text-slate-900 capitalize leading-relaxed">
                            {post.title}
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="text-slate-700 leading-relaxed">
                            {post.body}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Tablet View */}
            <div className="hidden md:block lg:hidden">
              <div className="overflow-hidden border border-slate-200 rounded-xl">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider w-16">
                          No.
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                          Title
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                          Content
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                      {posts.map((post, index) => (
                        <tr
                          key={post.id}
                          className="hover:bg-slate-50 transition-colors"
                        >
                          <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-slate-500 text-center">
                            {index + 1}
                          </td>
                          <td className="px-4 py-4">
                            <div className="font-semibold text-slate-900 text-sm capitalize">
                              {post.title}
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="text-slate-700 text-sm line-clamp-2">
                              {post.body}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Mobile Cards dengan Nomor */}
            <div className="md:hidden space-y-4">
              {posts.map((post, index) => (
                <div
                  key={post.id}
                  className="bg-slate-50 rounded-xl border border-slate-200 p-5 hover:border-blue-300 transition-colors"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg shrink-0">
                      <span className="text-sm font-bold text-blue-600">
                        {index + 1}
                      </span>
                    </div>
                    <h3 className="font-semibold text-slate-900 text-lg leading-tight capitalize flex-1">
                      {post.title}
                    </h3>
                  </div>
                  <p className="text-slate-700 leading-relaxed text-sm sm:text-base ml-11">
                    {post.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
