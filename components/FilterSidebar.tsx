interface FilterSidebarProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  totalBooks: number;
}

export default function FilterSidebar({
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  totalBooks,
}: FilterSidebarProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Filters</h2>

      {/* Results Count */}
      <div className="mb-6 p-3 bg-green-50 rounded-lg">
        <p className="text-sm text-gray-700">
          <span className="font-semibold text-green-700">{totalBooks}</span>{" "}
          books found
        </p>
      </div>

      {/* Sort Options */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Sort By</h3>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
        >
          <option value="title-asc">Title (A-Z)</option>
          <option value="title-desc">Title (Z-A)</option>
          <option value="category">Category</option>
        </select>
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Categories</h3>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          <button
            onClick={() => onCategoryChange("")}
            className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
              selectedCategory === ""
                ? "bg-green-600 text-white font-semibold"
                : "bg-gray-50 text-gray-700 hover:bg-gray-100"
            }`}
          >
            All Categories
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${
                selectedCategory === category
                  ? "bg-green-600 text-white font-semibold"
                  : "bg-gray-50 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
