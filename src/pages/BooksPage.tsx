import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, X } from 'lucide-react';
import { Book, BookCategory, BookFilterState, SortOption } from '../types';
import { bookService } from '../services/bookService';
import { BookGrid } from '../components/book/BookGrid';
import { BookFilter } from '../components/book/BookFilter';
import { BookSort } from '../components/book/BookSort';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Pagination } from '../components/common/Pagination';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

const INITIAL_FILTERS: BookFilterState = {
  searchQuery: '',
  categories: [],
  authors: [],
  formats: [],
  priceRange: [10, 80],
  minRating: 0,
  inStockOnly: false,
  sortBy: 'featured',
  page: 1,
  itemsPerPage: 8,
};

export const BooksPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState<BookFilterState>(INITIAL_FILTERS);
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<string[]>([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Sync URL params into filter state on initial load or change
  useEffect(() => {
    const search = searchParams.get('search') || '';
    const categoryParam = searchParams.get('category');
    const filterParam = searchParams.get('filter');

    setFilters((prev) => {
      let sortBy = prev.sortBy;
      if (filterParam === 'bestseller') sortBy = 'bestseller';
      if (filterParam === 'new') sortBy = 'newest';

      return {
        ...prev,
        searchQuery: search,
        categories: categoryParam ? [categoryParam as BookCategory] : [],
        sortBy,
        page: 1,
      };
    });
  }, [searchParams]);

  // Load Authors list once
  useEffect(() => {
    bookService.getAuthors().then(setAuthors);
  }, []);

  // Fetch books matching current filters
  const fetchFilteredBooks = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await bookService.getBooks(filters);
      setBooks(res.books);
      setTotalResults(res.total);
      setTotalPages(res.totalPages);
    } catch (err) {
      console.error('Error fetching books:', err);
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchFilteredBooks();
  }, [fetchFilteredBooks]);

  const handleFilterChange = (updated: Partial<BookFilterState>) => {
    setFilters((prev) => ({ ...prev, ...updated }));
  };

  const handleResetFilters = () => {
    setSearchParams({});
    setFilters(INITIAL_FILTERS);
  };

  const removeCategoryBadge = (cat: BookCategory) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c !== cat),
      page: 1,
    }));
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Books Catalog' }]} />

      {/* Page Title & Mobile Filter Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 font-serif">
            All Books & Editions
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Browse our full library of physical hardcovers, paperbacks, and digital editions
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsMobileFilterOpen(true)}
          className="lg:hidden self-start"
          leftIcon={<SlidersHorizontal className="w-4 h-4" />}
        >
          Filters ({totalResults})
        </Button>
      </div>

      {/* Active Filter Pills Bar */}
      {(filters.categories.length > 0 ||
        filters.searchQuery ||
        filters.inStockOnly ||
        filters.minRating > 0 ||
        filters.priceRange[1] < 80) && (
        <div className="flex flex-wrap items-center gap-2 p-3 bg-stone-100/80 rounded-xl text-xs">
          <span className="font-semibold text-stone-500">Active Filters:</span>

          {filters.searchQuery && (
            <Badge variant="stone" className="flex items-center gap-1.5 py-1">
              <span>Query: "{filters.searchQuery}"</span>
              <button
                onClick={() => {
                  setSearchParams({});
                  handleFilterChange({ searchQuery: '' });
                }}
              >
                <X className="w-3 h-3 hover:text-rose-600" />
              </button>
            </Badge>
          )}

          {filters.categories.map((cat) => (
            <Badge key={cat} variant="emerald" className="flex items-center gap-1.5 py-1">
              <span>{cat}</span>
              <button onClick={() => removeCategoryBadge(cat)}>
                <X className="w-3 h-3 hover:text-rose-600" />
              </button>
            </Badge>
          ))}

          {filters.inStockOnly && (
            <Badge variant="blue" className="flex items-center gap-1.5 py-1">
              <span>In Stock Only</span>
              <button onClick={() => handleFilterChange({ inStockOnly: false })}>
                <X className="w-3 h-3 hover:text-rose-600" />
              </button>
            </Badge>
          )}

          {filters.minRating > 0 && (
            <Badge variant="amber" className="flex items-center gap-1.5 py-1">
              <span>★ {filters.minRating}+ Stars</span>
              <button onClick={() => handleFilterChange({ minRating: 0 })}>
                <X className="w-3 h-3 hover:text-rose-600" />
              </button>
            </Badge>
          )}

          {filters.priceRange[1] < 80 && (
            <Badge variant="purple" className="flex items-center gap-1.5 py-1">
              <span>Max: ${filters.priceRange[1]}</span>
              <button onClick={() => handleFilterChange({ priceRange: [10, 80] })}>
                <X className="w-3 h-3 hover:text-rose-600" />
              </button>
            </Badge>
          )}

          <button
            onClick={handleResetFilters}
            className="text-xs text-rose-600 hover:underline font-bold ml-2"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Main Grid & Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-3 bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm sticky top-24">
          <BookFilter
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleResetFilters}
            authors={authors}
            totalResults={totalResults}
          />
        </aside>

        {/* Books List Content */}
        <section className="lg:col-span-9 space-y-6">
          <BookSort
            sortBy={filters.sortBy}
            onSortChange={(sortBy: SortOption) => handleFilterChange({ sortBy, page: 1 })}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            totalResults={totalResults}
          />

          <BookGrid
            books={books}
            isLoading={isLoading}
            viewMode={viewMode}
            onResetFilters={handleResetFilters}
          />

          {/* Pagination */}
          <Pagination
            currentPage={filters.page}
            totalPages={totalPages}
            onPageChange={(page: number) => {
              handleFilterChange({ page });
              window.scrollTo({ top: 120, behavior: 'smooth' });
            }}
          />
        </section>
      </div>

      {/* Mobile Filters Slide-over / Modal */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
          <div
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileFilterOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-xs bg-white shadow-2xl p-6 overflow-y-auto">
              <BookFilter
                filters={filters}
                onChange={handleFilterChange}
                onReset={handleResetFilters}
                authors={authors}
                totalResults={totalResults}
                onCloseMobile={() => setIsMobileFilterOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
