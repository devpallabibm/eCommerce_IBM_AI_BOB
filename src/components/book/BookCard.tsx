import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { Book } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatCurrency, calculateSavings } from '../../utils/formatters';
import { Badge } from '../common/Badge';
import { Rating } from '../common/Rating';
import { Button } from '../common/Button';
import { BookQuickView } from './BookQuickView';

export interface BookCardProps {
  book: Book;
  viewMode?: 'grid' | 'list';
}

export const BookCard: React.FC<BookCardProps> = ({ book, viewMode = 'grid' }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const isWishlisted = isInWishlist(book.id);

  const savings = calculateSavings(book.price, book.originalPrice);

  if (viewMode === 'list') {
    return (
      <>
        <div className="bg-white rounded-xl border border-stone-200/80 p-4 sm:p-5 flex flex-col sm:flex-row gap-5 hover:shadow-lg transition-all duration-300 group">
          {/* Cover image */}
          <div className="relative w-full sm:w-36 shrink-0 aspect-[2/3] rounded-lg overflow-hidden bg-stone-100 shadow-book">
            <img
              src={book.coverImage}
              alt={book.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            {book.discountPercentage && (
              <span className="absolute top-2 left-2 bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                -{book.discountPercentage}%
              </span>
            )}
          </div>

          {/* Details */}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <Badge variant="stone" size="sm">
                  {book.category}
                </Badge>
                <Badge variant="outline" size="sm">
                  {book.format}
                </Badge>
              </div>

              <Link to={`/books/${book.id}`}>
                <h3 className="text-base sm:text-lg font-bold text-stone-900 font-serif hover:text-emerald-700 transition-colors line-clamp-1">
                  {book.title}
                </h3>
              </Link>
              <p className="text-xs text-stone-500 mb-2">By <span className="font-medium text-stone-700">{book.author}</span></p>

              <Rating value={book.rating} count={book.reviewCount} size="sm" showNumber />

              <p className="text-xs text-stone-600 line-clamp-2 mt-2 leading-relaxed">
                {book.description}
              </p>
            </div>

            {/* Price & Action Footer */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-stone-100">
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold text-emerald-800">
                  {formatCurrency(book.price)}
                </span>
                {book.originalPrice && (
                  <span className="text-xs text-stone-400 line-through">
                    {formatCurrency(book.originalPrice)}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsQuickViewOpen(true)}
                  aria-label="Quick preview"
                >
                  <Eye className="w-3.5 h-3.5 sm:mr-1" />
                  <span className="hidden sm:inline">Preview</span>
                </Button>

                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => addToCart(book)}
                  leftIcon={<ShoppingBag className="w-3.5 h-3.5" />}
                >
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>

        <BookQuickView
          book={book}
          isOpen={isQuickViewOpen}
          onClose={() => setIsQuickViewOpen(false)}
        />
      </>
    );
  }

  // Grid View Card
  return (
    <>
      <div className="card-book group relative flex flex-col justify-between">
        {/* Cover with Overlay Controls */}
        <div className="relative aspect-[2/3] overflow-hidden bg-stone-100 p-4 flex items-center justify-center">
          <Link to={`/books/${book.id}`} className="w-full h-full block">
            <img
              src={book.coverImage}
              alt={book.title}
              className="w-full h-full object-cover rounded-md shadow-book-3d group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </Link>

          {/* Badges on top */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10 pointer-events-none">
            {book.discountPercentage && (
              <span className="bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                -{book.discountPercentage}%
              </span>
            )}
            {book.isBestseller && (
              <span className="bg-amber-500 text-stone-900 text-[10px] font-bold px-2 py-0.5 rounded shadow">
                Bestseller
              </span>
            )}
            {book.isNewArrival && (
              <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                New
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={() => toggleWishlist(book)}
            className={`absolute top-2.5 right-2.5 p-2 rounded-full transition-all duration-200 shadow-md ${
              isWishlisted
                ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                : 'bg-white/90 text-stone-500 hover:text-rose-600 hover:bg-white'
            }`}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
          </button>

          {/* Quick View Trigger on Hover */}
          <div className="absolute inset-x-4 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsQuickViewOpen(true)}
              className="bg-white/95 backdrop-blur-sm text-stone-800 shadow-md text-xs py-1.5 w-full justify-center"
              leftIcon={<Eye className="w-3.5 h-3.5" />}
            >
              Quick View
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[11px] text-stone-500 mb-1">
              <span className="text-emerald-700 font-medium truncate">{book.category}</span>
              <span className="text-stone-400">{book.format}</span>
            </div>

            <Link to={`/books/${book.id}`}>
              <h3 className="text-sm font-bold text-stone-900 font-serif group-hover:text-emerald-700 transition-colors line-clamp-1 mb-0.5">
                {book.title}
              </h3>
            </Link>
            <p className="text-xs text-stone-500 truncate mb-2">{book.author}</p>

            <Rating value={book.rating} count={book.reviewCount} size="sm" showNumber />
          </div>

          {/* Price & Add to Cart button */}
          <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-stone-100">
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-bold text-stone-900">
                  {formatCurrency(book.price)}
                </span>
                {book.originalPrice && (
                  <span className="text-[11px] text-stone-400 line-through">
                    {formatCurrency(book.originalPrice)}
                  </span>
                )}
              </div>
              {savings > 0 && (
                <span className="text-[10px] text-emerald-600 font-medium">
                  Save {formatCurrency(savings)}
                </span>
              )}
            </div>

            <button
              onClick={() => addToCart(book)}
              className="p-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 active:scale-95 transition-all shadow-sm"
              aria-label={`Add ${book.title} to shopping bag`}
              title="Add to Cart"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <BookQuickView
        book={book}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
    </>
  );
};
