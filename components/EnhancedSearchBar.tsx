"use client";

interface EnhancedSearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function EnhancedSearchBar({
  value,
  onChange,
}: EnhancedSearchBarProps) {
  return (
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
        <svg
          className="w-5 h-5 text-gray-400 group-focus-within:text-green-600 transition-colors duration-200"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by title, author, category, or tags..."
        className="w-full pl-14 pr-12 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-green-100 focus:border-green-500 outline-none transition-all duration-200 text-gray-900 placeholder-gray-400 text-base shadow-sm hover:border-gray-300"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute inset-y-0 right-0 flex items-center pr-5 text-gray-400 hover:text-gray-600 transition-colors"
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
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
      {/* Keyboard Hint */}
      {!value && (
        <div className="absolute inset-y-0 right-0 flex items-center pr-5 pointer-events-none">
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded border border-gray-300">
            <span>⌘</span>K
          </kbd>
        </div>
      )}
    </div>
  );
}
