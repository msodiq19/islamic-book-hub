"use client";

import { useState } from "react";
import { createRipple } from "@/lib/utils";

interface NavigationSidebarProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  totalBooks: number;
}

export default function NavigationSidebar({
  categories,
  selectedCategory,
  onCategoryChange,
  totalBooks,
}: NavigationSidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { icon: "🏠", label: "Discover", active: true },
    { icon: "📚", label: "My Library", active: false },
    { icon: "⭐", label: "Favourites", active: false },
    { icon: "📥", label: "Downloads", active: false },
    { icon: "🎧", label: "Audio Books", active: false },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-green-600 text-white p-3 rounded-xl shadow-lg hover:bg-green-700 transition-colors"
      >
        {isMobileOpen ? (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        )}
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-72 bg-white shadow-xl z-40 transform transition-transform duration-300 lg:translate-x-0 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-full overflow-y-auto p-6">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-linear-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center">
              <span className="text-white text-xl">📚</span>
            </div>
            <h2 className="font-bold text-xl text-gray-900">Islamic Hub</h2>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-2 mb-8">
            {navItems.map((item, index) => (
              <button
                key={index}
                onClick={createRipple}
                className={`relative overflow-hidden w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  item.active
                    ? "bg-linear-to-r from-green-600 to-emerald-600 text-white shadow-lg shadow-green-200"
                    : "text-gray-600 hover:bg-gray-50 hover:shadow-md"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="h-px bg-gray-200 my-6"></div>

          {/* Stats */}
          <div className="mb-6 p-4 bg-linear-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100">
            <p className="text-sm text-gray-600 mb-1">Total Collection</p>
            <p className="text-2xl font-bold text-green-700">{totalBooks}</p>
            <p className="text-xs text-gray-500 mt-1">Islamic Books</p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3 px-2">
              Categories
            </h3>
            <div className="space-y-1 max-h-96 overflow-y-auto pr-2">
              {categories
                .filter((cat) => cat !== "All")
                .map((category) => (
                  <button
                    key={category}
                    onClick={(e) => {
                      createRipple(e);
                      onCategoryChange(category);
                      setIsMobileOpen(false);
                    }}
                    className={`relative overflow-hidden w-full text-left px-4 py-2.5 rounded-lg transition-all duration-200 text-sm ${
                      selectedCategory === category
                        ? "bg-green-100 text-green-800 font-semibold shadow-sm"
                        : "text-gray-600 hover:bg-gray-50 hover:translate-x-1"
                    }`}
                  >
                    {category}
                  </button>
                ))}
            </div>
          </div>

          <div className="h-px bg-gray-200 my-6"></div>

          {/* Settings & Support */}
          <div className="space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-all duration-200">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="font-medium">Settings</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-all duration-200">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
              <span className="font-medium">Support</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
