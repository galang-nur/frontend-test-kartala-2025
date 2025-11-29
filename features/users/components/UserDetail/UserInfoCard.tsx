"use client";

import { Building2, MapPin, Mail } from "lucide-react";
import type { User } from "../../types";

interface UserInfoCardProps {
  user: User;
}

export function UserInfoCard({ user }: UserInfoCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
          {/* Avatar */}
          <div className="shrink-0">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-linear-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl sm:text-3xl font-bold shadow-lg">
              {user.name.charAt(0)}
            </div>
          </div>

          {/* Name & Username */}
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-2 wrap-break-words">
              {user.name}
            </h1>
            <p className="text-slate-600 text-base sm:text-lg">
              @{user.username}
            </p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Email */}
          <div className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 bg-slate-50 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors">
            <div className="shrink-0 mt-0.5">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                Email
              </div>
              <div className="font-medium text-slate-900 break-all text-sm sm:text-base">
                {user.email}
              </div>
            </div>
          </div>

          {/* City */}
          <div className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 bg-slate-50 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors">
            <div className="shrink-0 mt-0.5">
              <div className="p-2 bg-blue-100 rounded-lg">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                City
              </div>
              <div className="font-medium text-slate-900 text-sm sm:text-base">
                {user.address.city}
              </div>
            </div>
          </div>

          {/* Company */}
          <div className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 bg-slate-50 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors md:col-span-2">
            <div className="shrink-0 mt-0.5">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                Company
              </div>
              <div className="font-bold text-slate-900 text-base sm:text-lg mb-1">
                {user.company.name}
              </div>
              <div className="text-sm text-slate-600">
                {user.company.catchPhrase}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
