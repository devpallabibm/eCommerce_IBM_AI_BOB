import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, Heart, ArrowLeft } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { BookCard } from '../components/book/BookCard';

export const WishlistPage: React.FC = () => {
  const { wishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddAllToCart = () => {
    wishlist.forEach((book) => {
      addToCart(book, 1);
    });
  };

  if (wishlist.length === 0) {
    return (
      <div className="space-y-6">
        <Breadcrumbs items={[{ label: 'Reading Wishlist' }]} />
        <EmptyState
          type="wishlist"
          title="Your Wishlist is Empty"
          description="Save books you want to read later by clicking the heart icon on any title."
          actionText="Explore Recommendations"
          actionLink="/books"
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: 'Reading Wishlist' }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 font-serif">
            My Reading Wishlist ({wishlist.length})
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Saved titles for future reading and book club selections
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handleAddAllToCart}
            leftIcon={<ShoppingBag className="w-3.5 h-3.5" />}
          >
            Move All to Bag
          </Button>

          <button
            onClick={clearWishlist}
            className="text-xs text-stone-500 hover:text-rose-600 font-medium inline-flex items-center gap-1.5 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Wishlist</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {wishlist.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};
