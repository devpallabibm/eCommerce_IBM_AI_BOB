import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react';
import { Book } from '../../types';
import { BookCard } from '../book/BookCard';

export const BestsellerCarousel: React.FC<{ books: Book[] }> = ({ books }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-8 sm:py-12 bg-stone-100/70 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 rounded-3xl my-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5" />
            Trending Worldwide
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-serif mt-1">
            Bestsellers of the Season
          </h2>
        </div>

        {/* Carousel Prev/Next Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            className="p-2.5 rounded-full bg-white text-stone-700 border border-stone-200 shadow-sm hover:bg-stone-50 active:scale-95 transition-all"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2.5 rounded-full bg-white text-stone-700 border border-stone-200 shadow-sm hover:bg-stone-50 active:scale-95 transition-all"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={scrollRef}
        className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 pt-1 scroll-smooth snap-x snap-mandatory no-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {books.map((book) => (
          <div
            key={book.id}
            className="w-48 sm:w-60 shrink-0 snap-start"
          >
            <BookCard book={book} />
          </div>
        ))}
      </div>
    </section>
  );
};
