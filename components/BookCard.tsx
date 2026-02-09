import { Book } from "@/lib/types";

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-200">
      <div className="flex flex-col h-full">
        {/* Category Badge */}
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {book.category}
          </span>
          {book.subcategory && (
            <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
              {book.subcategory}
            </span>
          )}
        </div>

        {/* Book Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
          {book.title}
        </h3>

        {/* Author */}
        {book.author && (
          <p className="text-sm text-gray-600 mb-2 italic">by {book.author}</p>
        )}

        {/* Description */}
        {book.description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-3 grow">
            {book.description}
          </p>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {book.tags.slice(0, 4).map((tag, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
          {book.tags.length > 4 && (
            <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
              +{book.tags.length - 4} more
            </span>
          )}
        </div>

        {/* File Name */}
        <p className="text-xs text-gray-500 mt-auto pt-3 border-t border-gray-200 truncate">
          📄 {book.fileName}
        </p>
      </div>
    </div>
  );
}
