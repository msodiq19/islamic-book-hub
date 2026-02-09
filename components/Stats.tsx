import { Book } from "@/lib/types";

interface StatsProps {
  books: Book[];
  filteredCount: number;
}

export default function Stats({ books, filteredCount }: StatsProps) {
  const totalBooks = books.length;
  const categories = new Set(books.map((b) => b.category)).size;
  const authors = new Set(books.map((b) => b.author).filter(Boolean)).size;

  return (
    <div className="bg-linear-to-r from-green-600 to-emerald-600 rounded-lg shadow-lg p-6 mb-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center">
          <div className="text-3xl font-bold text-white mb-1">
            {filteredCount}
          </div>
          <div className="text-green-100 text-sm">
            Books {filteredCount !== totalBooks && `of ${totalBooks}`}
          </div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-white mb-1">{categories}</div>
          <div className="text-green-100 text-sm">Categories</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-white mb-1">{authors}</div>
          <div className="text-green-100 text-sm">Authors</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-white mb-1">📚</div>
          <div className="text-green-100 text-sm">Free Library</div>
        </div>
      </div>
    </div>
  );
}
