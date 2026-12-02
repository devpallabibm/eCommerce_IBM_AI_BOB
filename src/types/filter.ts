import { BookCategory, BookFormat } from './book';

export type SortOption = 
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'newest'
  | 'title-asc'
  | 'bestseller';

export interface BookFilterState {
  searchQuery: string;
  categories: BookCategory[];
  authors: string[];
  formats: BookFormat[];
  priceRange: [number, number]; // [min, max]
  minRating: number; // 0, 1, 2, 3, 4, 5
  inStockOnly: boolean;
  sortBy: SortOption;
  page: number;
  itemsPerPage: number;
}
