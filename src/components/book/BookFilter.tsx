import React from 'react';
import { X, RotateCcw, Check, Star } from 'lucide-react';
import { BookCategory, BookFilterState, BookFormat } from '../../types';
import { mockCategories } from '../../data/mockCategories';
import { formatCurrency } from '../../utils/formatters';
import { Button } from '../common/Button';

export interface BookFilterProps {
  filters: BookFilterState;
  onChange: (updatedFilters: Partial<BookFilterState>) => void;
  onReset: () => void;
  authors: string[];
  totalResults: number;
  onCloseMobile?: () => void;
}

export const BookFilter: React.FC<BookFilterProps> = ({
  filters,
  onChange,
  onReset,
  authors,
  totalResults,
  onCloseMobile,
}) => {
  const categoryList: BookCategory[] = mockCategories.map((c) => c.name);
  const formatList: BookFormat[] = ['Hardcover', 'Paperback', 'E-Book'];

  const handleCategoryToggle = (cat: BookCategory) => {
    const current = filters.categories;
    const next = current.includes(cat)
      ? current.filter((c) => c !== cat)
      : [...current, cat];
    onChange({ categories: next, page: 1 });
  };

  const handleFormatToggle = (fmt: BookFormat) => {
    const current = filters.formats;
    const next = current.includes(fmt)
      ? current.filter((f) => f !== fmt)
      : [...current, fmt];
    onChange({ formats: next, page: 1 });
  };

  const handleAuthorToggle = (author: string) => {
    const current = filters.authors;
    const next = current.includes(author)
      ? current.filter((a) => a !== author)
      : [...current, author];
    onChange({ authors: next, page: 1 });
  };

  return (
    <div className="flex flex-col space-y-6 text-sm text-stone-800">
      {/* Mobile Header */}
      <div className="flex items-center justify-between pb-3 border-b border-stone-200 lg:hidden">
        <div>
          <h2 className="text-base font-bold text-stone-900 font-serif">Filter Books</h2>
          <p className="text-xs text-stone-500">{totalResults} results found</p>
        </div>
        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100"
            aria-label="Close filters"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Header for desktop */}
      <div className="hidden lg:flex items-center justify-between">
        <h3 className="font-bold text-stone-900 font-serif text-base tracking-wide">Filters</h3>
        <button
          onClick={onReset}
          className="text-xs text-stone-500 hover:text-emerald-700 font-medium inline-flex items-center gap-1 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset all</span>
        </button>
      </div>

      {/* In Stock toggle */}
      <div className="pt-1">
        <label className="flex items-center justify-between cursor-pointer p-3 rounded-xl bg-stone-50 hover:bg-stone-100/80 transition-colors border border-stone-200/80">
          <span className="font-semibold text-xs text-stone-800 uppercase tracking-wider">
            In Stock Only
          </span>
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onChange({ inStockOnly: e.target.checked, page: 1 })}
            className="w-4 h-4 text-emerald-600 rounded border-stone-300 focus:ring-emerald-500 cursor-pointer"
          />
        </label>
      </div>

      {/* Categories */}
      <div className="space-y-3">
        <h4 className="font-bold text-xs uppercase tracking-wider text-stone-600">Categories</h4>
        <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
          {categoryList.map((category) => {
            const isSelected = filters.categories.includes(category);
            return (
              <label
                key={category}
                className="flex items-center justify-between text-xs text-stone-700 hover:text-stone-900 cursor-pointer group select-none"
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'border-stone-300 bg-white group-hover:border-stone-400'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span>{category}</span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range Slider & Inputs */}
      <div className="space-y-3 pt-2 border-t border-stone-100">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-xs uppercase tracking-wider text-stone-600">Max Price</h4>
          <span className="text-xs font-semibold text-emerald-700">
            {formatCurrency(filters.priceRange[1])}
          </span>
        </div>
        <input
          type="range"
          min="10"
          max="80"
          step="1"
          value={filters.priceRange[1]}
          onChange={(e) =>
            onChange({
              priceRange: [filters.priceRange[0], parseFloat(e.target.value)],
              page: 1,
            })
          }
          className="w-full accent-emerald-600 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-stone-400">
          <span>$10</span>
          <span>$45</span>
          <span>$80</span>
        </div>
      </div>

      {/* Rating */}
      <div className="space-y-2.5 pt-2 border-t border-stone-100">
        <h4 className="font-bold text-xs uppercase tracking-wider text-stone-600">Minimum Rating</h4>
        <div className="space-y-1.5">
          {[4, 3, 2, 0].map((rating) => {
            const isSelected = filters.minRating === rating;
            return (
              <button
                key={rating}
                type="button"
                onClick={() => onChange({ minRating: rating, page: 1 })}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                  isSelected
                    ? 'bg-emerald-50 text-emerald-800 font-semibold'
                    : 'text-stone-600 hover:bg-stone-50'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{rating === 0 ? 'All ratings' : `${rating} stars & up`}</span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Format */}
      <div className="space-y-2.5 pt-2 border-t border-stone-100">
        <h4 className="font-bold text-xs uppercase tracking-wider text-stone-600">Book Format</h4>
        <div className="flex flex-wrap gap-1.5">
          {formatList.map((format) => {
            const isSelected = filters.formats.includes(format);
            return (
              <button
                key={format}
                type="button"
                onClick={() => handleFormatToggle(format)}
                className={`text-xs px-2.5 py-1 rounded-md border font-medium transition-all ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                    : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                }`}
              >
                {format}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile bottom apply button */}
      {onCloseMobile && (
        <div className="pt-4 lg:hidden">
          <Button variant="primary" className="w-full" onClick={onCloseMobile}>
            Apply Filters ({totalResults} books)
          </Button>
        </div>
      )}
    </div>
  );
};
