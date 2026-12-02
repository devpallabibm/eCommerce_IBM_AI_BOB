import { Book, BookCategory, BookFilterState, CategoryInfo, Review } from '../types';
import { mockBooks } from '../data/mockBooks';
import { mockCategories } from '../data/mockCategories';
import { mockReviews, defaultReviews } from '../data/mockReviews';
import { delay, generateId } from '../utils/helpers';

export interface BooksResponse {
  books: Book[];
  total: number;
  page: number;
  totalPages: number;
  hasMore: boolean;
}

export const bookService = {
  /**
   * Fetch books with filtering, searching, sorting, and pagination
   */
  async getBooks(filters?: Partial<BookFilterState>): Promise<BooksResponse> {
    await delay(350);

    let result = [...mockBooks];

    if (filters) {
      // 1. Search Query
      if (filters.searchQuery && filters.searchQuery.trim() !== '') {
        const query = filters.searchQuery.toLowerCase().trim();
        result = result.filter(
          (book) =>
            book.title.toLowerCase().includes(query) ||
            book.author.toLowerCase().includes(query) ||
            book.description.toLowerCase().includes(query) ||
            book.tags.some((tag) => tag.toLowerCase().includes(query)) ||
            book.category.toLowerCase().includes(query)
        );
      }

      // 2. Categories Filter
      if (filters.categories && filters.categories.length > 0) {
        result = result.filter((book) => filters.categories!.includes(book.category));
      }

      // 3. Authors Filter
      if (filters.authors && filters.authors.length > 0) {
        result = result.filter((book) => filters.authors!.includes(book.author));
      }

      // 4. Formats Filter
      if (filters.formats && filters.formats.length > 0) {
        result = result.filter((book) => filters.formats!.includes(book.format));
      }

      // 5. Price Range Filter
      if (filters.priceRange) {
        const [min, max] = filters.priceRange;
        result = result.filter((book) => book.price >= min && book.price <= max);
      }

      // 6. Minimum Rating Filter
      if (filters.minRating && filters.minRating > 0) {
        result = result.filter((book) => book.rating >= filters.minRating!);
      }

      // 7. In-Stock Only Filter
      if (filters.inStockOnly) {
        result = result.filter((book) => book.inStock);
      }

      // 8. Sorting
      if (filters.sortBy) {
        switch (filters.sortBy) {
          case 'price-asc':
            result.sort((a, b) => a.price - b.price);
            break;
          case 'price-desc':
            result.sort((a, b) => b.price - a.price);
            break;
          case 'rating-desc':
            result.sort((a, b) => b.rating - a.rating);
            break;
          case 'newest':
            result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
            break;
          case 'title-asc':
            result.sort((a, b) => a.title.localeCompare(b.title));
            break;
          case 'bestseller':
            result.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
            break;
          case 'featured':
          default:
            result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
            break;
        }
      }
    }

    const page = filters?.page || 1;
    const itemsPerPage = filters?.itemsPerPage || 8;
    const total = result.length;
    const totalPages = Math.ceil(total / itemsPerPage) || 1;
    const startIndex = (page - 1) * itemsPerPage;
    const paginatedBooks = result.slice(startIndex, startIndex + itemsPerPage);

    return {
      books: paginatedBooks,
      total,
      page,
      totalPages,
      hasMore: page < totalPages,
    };
  },

  /**
   * Get single book by ID
   */
  async getBookById(id: string): Promise<Book | null> {
    await delay(250);
    const book = mockBooks.find((b) => b.id === id);
    return book || null;
  },

  /**
   * Get all categories
   */
  async getCategories(): Promise<CategoryInfo[]> {
    await delay(150);
    return mockCategories;
  },

  /**
   * Get featured books for home hero & spotlight
   */
  async getFeaturedBooks(): Promise<Book[]> {
    await delay(200);
    return mockBooks.filter((book) => book.isFeatured).slice(0, 6);
  },

  /**
   * Get bestsellers for carousel
   */
  async getBestsellerBooks(): Promise<Book[]> {
    await delay(200);
    return mockBooks.filter((book) => book.isBestseller).slice(0, 8);
  },

  /**
   * Get new arrivals
   */
  async getNewArrivals(): Promise<Book[]> {
    await delay(200);
    return mockBooks.filter((book) => book.isNewArrival || book.rating >= 4.8).slice(0, 8);
  },

  /**
   * Get related books by category or tags
   */
  async getRelatedBooks(category: BookCategory, currentBookId: string): Promise<Book[]> {
    await delay(200);
    return mockBooks
      .filter((b) => b.id !== currentBookId && b.category === category)
      .slice(0, 4);
  },

  /**
   * Get unique authors for filters
   */
  async getAuthors(): Promise<string[]> {
    const authors = Array.from(new Set(mockBooks.map((b) => b.author)));
    return authors.sort();
  },

  /**
   * Get reviews for a specific book
   */
  async getReviewsByBookId(bookId: string): Promise<Review[]> {
    await delay(200);
    return mockReviews[bookId] || defaultReviews;
  },

  /**
   * Submit a new customer review
   */
  async addReview(
    bookId: string,
    data: { userName: string; rating: number; title: string; comment: string }
  ): Promise<Review> {
    await delay(400);
    const newReview: Review = {
      id: generateId('rev'),
      bookId,
      userName: data.userName,
      userAvatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150`,
      rating: data.rating,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      title: data.title,
      comment: data.comment,
      verifiedPurchase: true,
      likesCount: 1,
    };

    if (!mockReviews[bookId]) {
      mockReviews[bookId] = [];
    }
    mockReviews[bookId].unshift(newReview);
    return newReview;
  },
};
