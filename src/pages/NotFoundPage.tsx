import React from 'react';
import { Link } from 'react-router-dom';
import { BookX, ArrowRight, Home } from 'lucide-react';
import { Button } from '../components/common/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 sm:py-24 space-y-5 animate-fade-in max-w-md mx-auto">
      <div className="w-24 h-24 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center ring-8 ring-emerald-50/50">
        <BookX className="w-12 h-12" />
      </div>

      <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-100/60 px-3 py-1 rounded-full">
        404 Page Not Found
      </span>

      <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 font-serif">
        This Chapter is Missing
      </h1>

      <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
        The page or book you were searching for seems to have wandered off our shelves. Let's guide you back to our library catalog.
      </p>

      <div className="flex items-center gap-3 pt-2">
        <Link to="/">
          <Button variant="secondary" size="md" leftIcon={<Home className="w-4 h-4" />}>
            Home
          </Button>
        </Link>
        <Link to="/books">
          <Button variant="primary" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
            Explore Books
          </Button>
        </Link>
      </div>
    </div>
  );
};
