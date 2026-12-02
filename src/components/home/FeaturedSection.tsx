import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Sparkles, Award } from 'lucide-react';
import { Book } from '../../types';
import { BookCard } from '../book/BookCard';

export interface FeaturedSectionProps {
  featuredBooks: Book[];
  bestsellerBooks: Book[];
  newArrivals: Book[];
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({
  featuredBooks,
  bestsellerBooks,
  newArrivals,
}) => {
  const [activeTab, setActiveTab] = useState<'featured' | 'bestsellers' | 'new'>('featured');

  const getDisplayedBooks = () => {
    switch (activeTab) {
      case 'bestsellers':
        return bestsellerBooks.slice(0, 8);
      case 'new':
        return newArrivals.slice(0, 8);
      case 'featured':
      default:
        return featuredBooks.slice(0, 8);
    }
  };

  const displayed = getDisplayedBooks();

  return (
    <section className="py-8 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">
            Handpicked Titles
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-serif mt-1">
            Featured Book Selections
          </h2>
        </div>

        {/* Tab buttons */}
        <div className="flex items-center gap-1.5 p-1 bg-stone-200/80 rounded-xl max-w-full overflow-x-auto">
          <button
            onClick={() => setActiveTab('featured')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'featured'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Editor's Picks</span>
          </button>

          <button
            onClick={() => setActiveTab('bestsellers')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'bestsellers'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>Top Bestsellers</span>
          </button>

          <button
            onClick={() => setActiveTab('new')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'new'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Award className="w-3.5 h-3.5 text-indigo-500" />
            <span>New Releases</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {displayed.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      <div className="text-center mt-10">
        <Link
          to="/books"
          className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100/80 px-6 py-3 rounded-xl border border-emerald-200 transition-all duration-200"
        >
          <span>Explore All 200+ Books in Store</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
};
