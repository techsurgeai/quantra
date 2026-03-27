"use client";

import { Search, ChevronDown, TrendingUp } from "lucide-react";
import Image from "next/image";

export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-100 bg-white px-6">
      {/* Search */}
      <div className="relative w-72">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search"
          className="w-full rounded-xl bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      {/* Market Info */}
      <div className="flex items-center gap-6">
        {/* Market Status */}
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
          <span className="text-sm font-medium text-gray-700">Market Open</span>
        </div>

        {/* S&P 500 */}
        <div className="flex items-center gap-1.5">
          <span className="text-sm text-gray-600">S&P 500:</span>
          <span className="text-sm font-semibold text-green-500">+0.82%</span>
          <TrendingUp size={14} className="text-green-500" />
        </div>

        {/* NASDAQ */}
        <div className="flex items-center gap-1.5">
          <span className="text-sm text-gray-600">NASDAQ:</span>
          <span className="text-sm font-semibold text-green-500">+1.24%</span>
          <TrendingUp size={14} className="text-green-500" />
        </div>
      </div>

      {/* User Profile */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 overflow-hidden rounded-full bg-gray-200">
          <Image
            src="/images/avatar.png"
            alt="User"
            width={40}
            height={40}
            className="h-full w-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
            }}
          />
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-gray-900">Moni Roy</p>
          <p className="text-xs text-gray-500">$127,453.21</p>
        </div>
        <ChevronDown size={16} className="text-gray-400" />
      </div>
    </header>
  );
}
