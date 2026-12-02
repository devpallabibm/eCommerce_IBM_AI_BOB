import React from 'react';
import { Book } from '../../types';
import { BookCard } from './BookCard';
import { BookCardSkeleton } from '../common/Skeleton';
import { EmptyState } from '../common/EmptyState';

export interface BookGridProps {
  books: Book[];
  isLoading?: boolean;
  viewMode?: 'grid' | 'list';
  onResetFilters?: () => void;
}

export const BookGrid: React.FC<BookGridProps> = ({
  books,
  isLoading = false,
  viewMode = 'grid',
  onResetFilters,
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <BookCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <EmptyState
        type="search"
        title="No books matched your criteria"
        description="Try adjusting your filters, searching for a different title or author, or clearing active filters."
        actionText="Reset All Filters"
        onActionClick={onResetFilters}
      />
    );
  }

  if (viewMode === 'list') {
    return (
      <div className="flex flex-col space-y-4">
        {books.map((book) => (
          <BookCard key={book.id} book={book} viewMode="list" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {books.map((book) => (
        <BookCard key={book.id} book={book} viewMode="grid" />
      ))}
    </div>
  );
};
