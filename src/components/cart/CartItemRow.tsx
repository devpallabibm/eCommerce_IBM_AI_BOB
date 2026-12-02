import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { CartItem } from '../../types';
import { QuantitySelector } from '../common/QuantitySelector';
import { formatCurrency } from '../../utils/formatters';
import { useCart } from '../../context/CartContext';

export const CartItemRow: React.FC<{ item: CartItem }> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { book, quantity, selectedFormat } = item;
  const itemTotal = book.price * quantity;

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4 border-b border-stone-200/80 animate-fade-in">
      {/* Book Thumbnail & Info */}
      <div className="flex items-start gap-4 flex-1">
        <Link to={`/books/${book.id}`} className="shrink-0 w-16 sm:w-20 aspect-[2/3] rounded-md overflow-hidden bg-stone-100 shadow-sm block">
          <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" />
        </Link>

        <div className="space-y-1">
          <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded">
            {selectedFormat}
          </span>
          <Link to={`/books/${book.id}`} className="block">
            <h4 className="text-sm sm:text-base font-bold text-stone-900 font-serif hover:text-emerald-700 transition-colors line-clamp-1">
              {book.title}
            </h4>
          </Link>
          <p className="text-xs text-stone-500">By {book.author}</p>
          <p className="text-xs font-semibold text-stone-700 sm:hidden">
            {formatCurrency(book.price)} each
          </p>
        </div>
      </div>

      {/* Quantity & Actions */}
      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
        <QuantitySelector
          quantity={quantity}
          onChange={(newQty) => updateQuantity(book.id, newQty, selectedFormat)}
          max={book.stockCount || 20}
          size="sm"
        />

        <div className="text-right min-w-[5rem]">
          <p className="text-sm font-bold text-stone-900">{formatCurrency(itemTotal)}</p>
          {quantity > 1 && (
            <p className="text-[10px] text-stone-400 hidden sm:block">
              {formatCurrency(book.price)}/ea
            </p>
          )}
        </div>

        <button
          onClick={() => removeFromCart(book.id, selectedFormat)}
          className="text-stone-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors"
          aria-label={`Remove ${book.title} from cart`}
          title="Remove Item"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
