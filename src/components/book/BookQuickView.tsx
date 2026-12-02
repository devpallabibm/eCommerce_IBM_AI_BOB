import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, Check, ArrowRight } from 'lucide-react';
import { Book } from '../../types';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Rating } from '../common/Rating';
import { Badge } from '../common/Badge';
import { QuantitySelector } from '../common/QuantitySelector';
import { formatCurrency } from '../../utils/formatters';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export interface BookQuickViewProps {
  book: Book;
  isOpen: boolean;
  onClose: () => void;
}

export const BookQuickView: React.FC<BookQuickViewProps> = ({ book, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [selectedFormat, setSelectedFormat] = useState(book.format);

  const isWishlisted = isInWishlist(book.id);

  const handleAddToCart = () => {
    addToCart(book, quantity, selectedFormat);
    onClose();
  };

  const formats = ['Hardcover', 'Paperback', 'E-Book'];

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
        {/* Cover visual */}
        <div className="sm:col-span-5 flex justify-center">
          <div className="w-48 sm:w-full aspect-[2/3] rounded-xl overflow-hidden shadow-book-3d bg-stone-100">
            <img
              src={book.coverImage}
              alt={book.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Info */}
        <div className="sm:col-span-7 flex flex-col space-y-3.5">
          <div className="flex items-center gap-2">
            <Badge variant="emerald" size="sm">{book.category}</Badge>
            {book.inStock ? (
              <span className="text-xs text-emerald-700 font-medium flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> In Stock ({book.stockCount})
              </span>
            ) : (
              <span className="text-xs text-rose-600 font-medium">Out of stock</span>
            )}
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-serif leading-tight">
            {book.title}
          </h2>

          <p className="text-sm text-stone-500">
            By <span className="font-semibold text-stone-800">{book.author}</span>
          </p>

          <Rating value={book.rating} count={book.reviewCount} size="md" showNumber />

          {/* Pricing */}
          <div className="flex items-baseline gap-2 pt-1">
            <span className="text-2xl font-bold text-stone-900">
              {formatCurrency(book.price)}
            </span>
            {book.originalPrice && (
              <span className="text-sm text-stone-400 line-through">
                {formatCurrency(book.originalPrice)}
              </span>
            )}
            {book.discountPercentage && (
              <Badge variant="rose" size="sm">Save {book.discountPercentage}%</Badge>
            )}
          </div>

          <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
            {book.description}
          </p>

          {/* Format selector */}
          <div className="space-y-1.5 pt-1">
            <label className="text-xs font-semibold text-stone-700">Choose Edition:</label>
            <div className="flex flex-wrap gap-2">
              {formats.map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setSelectedFormat(fmt as any)}
                  className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
                    selectedFormat === fmt
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800 ring-1 ring-emerald-600'
                      : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & CTA */}
          <div className="flex items-center gap-3 pt-3">
            <QuantitySelector
              quantity={quantity}
              onChange={setQuantity}
              max={book.stockCount || 10}
            />

            <Button
              variant="primary"
              className="flex-1"
              onClick={handleAddToCart}
              leftIcon={<ShoppingBag className="w-4 h-4" />}
            >
              Add to Bag
            </Button>

            <button
              onClick={() => toggleWishlist(book)}
              className={`p-2.5 rounded-lg border transition-colors ${
                isWishlisted
                  ? 'border-rose-300 bg-rose-50 text-rose-600'
                  : 'border-stone-200 text-stone-500 hover:text-rose-600'
              }`}
              aria-label="Wishlist"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-600' : ''}`} />
            </button>
          </div>

          <div className="pt-2 text-right">
            <Link
              to={`/books/${book.id}`}
              onClick={onClose}
              className="text-xs text-emerald-700 hover:text-emerald-800 font-semibold inline-flex items-center gap-1 group"
            >
              <span>View full details & reviews</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  );
};
