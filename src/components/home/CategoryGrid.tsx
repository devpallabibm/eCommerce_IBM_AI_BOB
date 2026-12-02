import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Sparkles, Code, TrendingUp, Compass, Sun, User, Landmark } from 'lucide-react';
import { CategoryInfo } from '../../types';

export const CategoryGrid: React.FC<{ categories: CategoryInfo[] }> = ({ categories }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-indigo-500" />;
      case 'Code':
        return <Code className="w-5 h-5 text-emerald-500" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-blue-500" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-rose-500" />;
      case 'Sun':
        return <Sun className="w-5 h-5 text-amber-500" />;
      case 'User':
        return <User className="w-5 h-5 text-green-500" />;
      case 'Landmark':
        return <Landmark className="w-5 h-5 text-stone-500" />;
      case 'BookOpen':
      default:
        return <BookOpen className="w-5 h-5 text-orange-500" />;
    }
  };

  return (
    <section className="py-8 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">
            Curated Genres
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-serif mt-1">
            Browse by Category
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Dive into handpicked selections across timeless and modern fields
          </p>
        </div>

        <Link
          to="/books"
          className="text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 group"
        >
          <span>View all categories</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/books?category=${encodeURIComponent(cat.name)}`}
            className="group relative overflow-hidden rounded-2xl bg-white border border-stone-200/80 p-5 shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-stone-50 border border-stone-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                {getIcon(cat.iconName)}
              </div>

              <div>
                <h3 className="text-sm sm:text-base font-bold text-stone-900 font-serif group-hover:text-emerald-700 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-stone-500 line-clamp-2 mt-1">
                  {cat.description}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 mt-2 border-t border-stone-100 text-xs">
              <span className="font-semibold text-stone-400 group-hover:text-emerald-600 transition-colors">
                {cat.bookCount} Books
              </span>
              <span className="text-stone-300 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all">
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
