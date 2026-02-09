"use client";

import { Book } from "@/lib/types";
import { useState } from "react";
import { createRipple } from "@/lib/utils";

interface EnhancedBookCardProps {
  book: Book;
}

export default function EnhancedBookCard({ book }: EnhancedBookCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Generate consistent random values based on book id
  const bookHash = book.id
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const viewCount = 100 + (bookHash % 900);

  // Generate a unique gradient for book cover based on category
  const getCoverGradient = () => {
    const gradients = {
      Aqeedah: "from-emerald-600 to-teal-600",
      Fiqh: "from-blue-600 to-cyan-600",
      "Hadith Collections": "from-amber-600 to-orange-600",
      "Hadith Sciences": "from-yellow-600 to-amber-600",
      "Quran Studies": "from-green-700 to-emerald-700",
      Seerah: "from-purple-600 to-indigo-600",
      Biographies: "from-pink-600 to-rose-600",
      "Seeking Knowledge": "from-indigo-600 to-blue-600",
      Spirituality: "from-violet-600 to-purple-600",
      "Manners & Ethics": "from-teal-600 to-cyan-600",
      "Family & Marriage": "from-rose-600 to-pink-600",
      Dawah: "from-lime-600 to-green-600",
      "Children's Education": "from-orange-500 to-amber-500",
      "General Islamic Knowledge": "from-sky-600 to-blue-600",
      "Islamic History": "from-stone-600 to-gray-600",
      "Islamic Politics": "from-slate-700 to-gray-700",
      "Islamic Economics": "from-emerald-700 to-green-800",
      default: "from-green-600 to-emerald-600",
    };
    return (
      gradients[book.category as keyof typeof gradients] || gradients.default
    );
  };

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden h-full flex flex-col">
        {/* Book Cover Area */}
        <div
          className={`relative h-64 overflow-hidden bg-linear-to-br ${getCoverGradient()}`}
        >
          {/* Geometric Pattern Overlay */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id={`pattern-${book.id}`}
                  x="0"
                  y="0"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M0 20 L20 0 L40 20 L20 40 Z"
                    fill="white"
                    opacity="0.3"
                  />
                </pattern>
              </defs>
              <rect
                width="100%"
                height="100%"
                fill={`url(#pattern-${book.id})`}
              />
            </svg>
          </div>

          {/* Book Cover Content */}
          <div className="relative h-full p-6 flex flex-col items-center justify-center text-center">
            <div className="text-6xl mb-4">📚</div>
            <h4 className="text-white font-bold text-lg line-clamp-3 drop-shadow-lg">
              {book.title}
            </h4>
          </div>

          {/* Hover Overlay with Quick Actions */}
          <div
            className={`absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent flex items-end justify-center p-4 transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="flex gap-2">
              <button
                onClick={createRipple}
                className="relative overflow-hidden bg-white text-gray-900 px-4 py-2 rounded-lg font-medium text-sm hover:bg-gray-100 transition-all transform hover:scale-105 hover:shadow-lg duration-200"
              >
                View Details
              </button>
              <button
                onClick={createRipple}
                className="relative overflow-hidden bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-all transform hover:scale-105 hover:shadow-lg duration-200"
              >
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
                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Popular Badge */}
          {viewCount > 700 && (
            <div className="absolute top-3 right-3">
              <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                Popular
              </span>
            </div>
          )}
        </div>

        {/* Card Content */}
        <div className="p-5 flex-1 flex flex-col">
          {/* Category Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
              {book.category}
            </span>
            {book.subcategory && (
              <span className="bg-emerald-50 text-emerald-700 text-xs font-medium px-3 py-1 rounded-full">
                {book.subcategory}
              </span>
            )}
          </div>

          {/* Book Title */}
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-green-700 transition-colors">
            {book.title}
          </h3>

          {/* Author */}
          {book.author && (
            <p className="text-sm text-gray-600 mb-3 italic flex items-center gap-1">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              {book.author}
            </p>
          )}

          {/* Description */}
          {book.description && (
            <p className="text-sm text-gray-600 mb-4 line-clamp-3 grow">
              {book.description}
            </p>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {book.tags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-md hover:bg-green-100 hover:text-green-800 transition-all duration-200 cursor-pointer transform hover:scale-105"
              >
                #{tag}
              </span>
            ))}
            {book.tags.length > 3 && (
              <span className="text-gray-500 text-xs px-2 py-1 bg-gray-50 rounded-md">
                +{book.tags.length - 3} more
              </span>
            )}
          </div>

          {/* Footer Metadata */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-medium text-gray-700">4.5</span>
              </div>
              <div className="flex items-center gap-1">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                <span>{viewCount}</span>
              </div>
            </div>
            <button
              onClick={createRipple}
              className="relative overflow-hidden text-green-600 hover:text-green-700 hover:bg-green-50 p-2 rounded-lg transition-all duration-200 transform hover:scale-110 group"
              aria-label="Download book"
            >
              <svg
                className="w-5 h-5 group-hover:animate-bounce"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
