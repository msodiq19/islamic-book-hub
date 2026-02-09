export interface Book {
  id: string;
  title: string;
  fileName: string;
  category: string;
  subcategory?: string;
  author?: string;
  tags: string[];
  description?: string;
}

export interface BookFilters {
  category?: string;
  searchQuery?: string;
  tags?: string[];
}
