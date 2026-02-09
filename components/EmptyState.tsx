"use client";

import { createRipple } from "@/lib/utils";

interface EmptyStateProps {
  searchQuery?: string;
  onReset: () => void;
}

export default function EmptyState({ searchQuery, onReset }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      {/* Illustration */}
      <div className="relative w-64 h-64 mb-8">
        <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full opacity-50 animate-pulse"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            className="w-32 h-32 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
        </div>
      </div>

      {/* Message */}
      <h3 className="text-2xl font-bold text-gray-900 mb-2">
        {searchQuery ? "No books found" : "No books to display"}
      </h3>
      <p className="text-gray-600 text-center max-w-md mb-8">
        {searchQuery
          ? `We couldn't find any books matching "${searchQuery}". Try adjusting your search or filters.`
          : "Select a category or use the search to discover Islamic books."}
      </p>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={(e) => {
            createRipple(e);
            onReset();
          }}
          className="relative overflow-hidden px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-all duration-200 shadow-lg shadow-green-200 hover:shadow-xl hover:shadow-green-300 transform hover:-translate-y-0.5 hover:scale-105"
        >
          Clear Filters
        </button>
        <button
          onClick={createRipple}
          className="relative overflow-hidden px-6 py-3 bg-white text-gray-700 rounded-xl font-semibold border-2 border-gray-200 hover:border-green-600 hover:text-green-700 transition-all duration-200 hover:shadow-md transform hover:-translate-y-0.5"
        >
          Browse All Books
        </button>
      </div>

      {/* Popular Categories */}
      <div className="mt-12 w-full max-w-2xl">
        <p className="text-sm text-gray-600 mb-4 text-center">
          Popular Categories:
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {["Aqeedah", "Fiqh", "Hadith", "Quran Studies", "Seerah"].map(
            (cat) => (
              <button
                key={cat}
                onClick={createRipple}
                className="relative overflow-hidden px-4 py-2 bg-gray-50 text-gray-700 rounded-lg text-sm hover:bg-green-50 hover:text-green-700 transition-all duration-200 transform hover:scale-105 hover:shadow-md"
              >
                {cat}
              </button>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
