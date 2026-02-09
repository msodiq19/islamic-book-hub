"use client";

import { useState, useMemo } from "react";
import { books } from "@/lib/books-data";
import EnhancedBookCard from "@/components/EnhancedBookCard";
import EnhancedSearchBar from "@/components/EnhancedSearchBar";
import NavigationSidebar from "@/components/NavigationSidebar";
import EnhancedStats from "@/components/EnhancedStats";
import EmptyState from "@/components/EmptyState";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter books based on search and category
  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch =
        searchQuery === "" ||
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.tags?.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase()),
        );

      const matchesCategory =
        selectedCategory === "All" || book.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("All");
  };

  // Get all unique categories
  const categories = useMemo(() => {
    const cats = Array.from(new Set(books.map((book) => book.category)));
    return ["All", ...cats.sort()];
  }, []);

  return (
    <main className="min-h-screen bg-linear-to-br from-gray-50 via-white to-green-50">
      {/* Sidebar */}
      <NavigationSidebar
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        totalBooks={books.length}
      />

      {/* Main Content */}
      <div className="lg:ml-72">
        <div className="p-4 pt-16 lg:pt-4 md:p-8 lg:p-12 max-w-screen-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-8 bg-linear-to-b from-green-600 to-emerald-600 rounded-full"></div>
              <h1 className="text-4xl lg:text-5xl font-bold bg-linear-to-r from-gray-900 via-green-800 to-emerald-900 bg-clip-text text-transparent">
                Discover Islamic Knowledge
              </h1>
            </div>
            <p className="text-gray-600 text-lg ml-5">
              Access {books.length} authentic Islamic books from renowned
              scholars
            </p>
          </div>

          {/* Stats */}
          <EnhancedStats books={books} filteredCount={filteredBooks.length} />

          {/* Search */}
          <div className="mb-8">
            <EnhancedSearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>

          {/* Results Count */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedCategory === "All" ? "All Books" : selectedCategory}
              </h2>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                {filteredBooks.length}
              </span>
            </div>

            {(searchQuery || selectedCategory !== "All") && (
              <button
                onClick={handleReset}
                className="px-4 py-2 text-sm text-gray-600 hover:text-green-700 font-medium transition-colors"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* Books Grid */}
          {filteredBooks.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredBooks.map((book, index) => (
                <div
                  key={book.id}
                  style={{
                    animation: `fadeInUp 0.5s ease-out ${index * 0.05}s both`,
                  }}
                >
                  <EnhancedBookCard book={book} />
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {filteredBooks.length === 0 && (
            <EmptyState searchQuery={searchQuery} onReset={handleReset} />
          )}
        </div>
      </div>
    </main>
  );
}
