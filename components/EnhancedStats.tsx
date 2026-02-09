"use client";

import { Book } from "@/lib/types";
import { useEffect, useState } from "react";

interface EnhancedStatsProps {
  books: Book[];
  filteredCount: number;
}

export default function EnhancedStats({
  books,
  filteredCount,
}: EnhancedStatsProps) {
  const [animatedCount, setAnimatedCount] = useState(0);
  const [animatedCategories, setAnimatedCategories] = useState(0);
  const [animatedAuthors, setAnimatedAuthors] = useState(0);

  const totalBooks = books.length;
  const categories = new Set(books.map((b) => b.category)).size;
  const authors = new Set(books.map((b) => b.author).filter(Boolean)).size;

  // Animate numbers on mount
  useEffect(() => {
    const duration = 1000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setAnimatedCount(Math.floor(filteredCount * progress));
      setAnimatedCategories(Math.floor(categories * progress));
      setAnimatedAuthors(Math.floor(authors * progress));

      if (currentStep >= steps) {
        clearInterval(timer);
        setAnimatedCount(filteredCount);
        setAnimatedCategories(categories);
        setAnimatedAuthors(authors);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [filteredCount, categories, authors]);

  const stats = [
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      ),
      label: "Books",
      value: animatedCount,
      subtext:
        filteredCount !== totalBooks ? `of ${totalBooks}` : "in collection",
      color: "from-green-600 to-emerald-600",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
          />
        </svg>
      ),
      label: "Categories",
      value: animatedCategories,
      subtext: "topics",
      color: "from-blue-600 to-cyan-600",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
      label: "Authors",
      value: animatedAuthors,
      subtext: "scholars",
      color: "from-purple-600 to-pink-600",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ),
      label: "Free",
      value: "100%",
      subtext: "library",
      color: "from-amber-600 to-orange-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
          style={{
            animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
          }}
        >
          <div
            className={`inline-flex p-3 rounded-xl bg-linear-to-br ${stat.color} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
          >
            {stat.icon}
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">
            {typeof stat.value === "number"
              ? stat.value.toLocaleString()
              : stat.value}
          </div>
          <div className="text-sm font-medium text-gray-600 mb-1">
            {stat.label}
          </div>
          <div className="text-xs text-gray-500">{stat.subtext}</div>
        </div>
      ))}
    </div>
  );
}
