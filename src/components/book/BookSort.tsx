import React from 'react';
import { LayoutGrid, List, ArrowUpDown } from 'lucide-react';
import { SortOption } from '../../types';

export interface BookSortProps {
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  totalResults: number;
}

export const BookSort: React.FC<BookSortProps> = ({
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  totalResults,
}) => {
  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'featured', label: 'Featured & Popular' },
    { value: 'bestseller', label: 'Bestsellers' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating-desc', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest Arrivals' },
    { value: 'title-asc', label: 'Alphabetical: A-Z' },
  ];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-stone-200/80 shadow-sm">
      <div className="text-xs text-stone-500 font-medium">
        Showing <span className="font-bold text-stone-900">{totalResults}</span> books
      </div>

      <div className="flex items-center gap-3 justify-between sm:justify-end">
        {/* Sort Select */}
        <div className="flex items-center gap-2">
          <label htmlFor="book-sort-select" className="text-xs font-semibold text-stone-600 hidden sm:inline flex items-center gap-1">
            <ArrowUpDown className="w-3.5 h-3.5 text-stone-400" />
            Sort by:
          </label>
          <select
            id="book-sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="text-xs bg-stone-50 border border-stone-300 text-stone-800 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium cursor-pointer"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1 border-l border-stone-200 pl-3">
          <button
            type="button"
            onClick={() => onViewModeChange('grid')}
            className={`p-1.5 rounded-lg transition-colors ${
              viewMode === 'grid'
                ? 'bg-emerald-50 text-emerald-700'
                : 'text-stone-400 hover:text-stone-700 hover:bg-stone-50'
            }`}
            aria-label="Grid view"
            title="Grid view"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('list')}
            className={`p-1.5 rounded-lg transition-colors ${
              viewMode === 'list'
                ? 'bg-emerald-50 text-emerald-700'
                : 'text-stone-400 hover:text-stone-700 hover:bg-stone-50'
            }`}
            aria-label="List view"
            title="List view"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
