export type BookCategory = 
  | 'Fiction'
  | 'Non-Fiction'
  | 'Sci-Fi & Fantasy'
  | 'Mystery & Thriller'
  | 'Biography'
  | 'Self-Help'
  | 'Technology & Coding'
  | 'Business & Finance'
  | 'Romance'
  | 'History';

export type BookFormat = 'Hardcover' | 'Paperback' | 'E-Book' | 'Audiobook';

export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  rating: number;
  reviewCount: number;
  coverImage: string;
  secondaryImages?: string[];
  category: BookCategory;
  description: string;
  longDescription?: string;
  isbn: string;
  publishedDate: string;
  publisher: string;
  pages: number;
  language: string;
  format: BookFormat;
  inStock: boolean;
  stockCount: number;
  isFeatured?: boolean;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  tags: string[];
}

export interface CategoryInfo {
  id: string;
  name: BookCategory;
  description: string;
  iconName: string;
  bookCount: number;
  image: string;
  accentColor: string;
}
