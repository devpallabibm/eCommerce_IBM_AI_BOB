import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ArrowLeft, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { CartItemRow } from '../components/cart/CartItemRow';
import { CartSummaryCard } from '../components/cart/CartSummaryCard';

export const CartPage: React.FC = () => {
  const { items, summary, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="space-y-6">
        <Breadcrumbs items={[{ label: 'Shopping Bag' }]} />
        <EmptyState
          type="cart"
          title="Your Shopping Bag is Empty"
          description="Looks like you haven't added any books to your bag yet. Browse our curated catalog to find your next great read."
          actionText="Start Shopping"
          actionLink="/books"
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Shopping Bag' }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 font-serif">
            Your Shopping Bag
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Review your items, apply promo codes, and proceed to checkout
          </p>
        </div>

        <button
          onClick={clearCart}
          className="text-xs text-stone-500 hover:text-rose-600 font-medium inline-flex items-center gap-1.5 self-start transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear All Items</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Cart Items List */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-stone-200/80 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="divide-y divide-stone-100">
            {items.map((item) => (
              <CartItemRow
                key={`${item.book.id}-${item.selectedFormat}`}
                item={item}
              />
            ))}
          </div>

          <div className="pt-4 flex items-center justify-between text-xs">
            <Link
              to="/books"
              className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-bold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Continue Shopping</span>
            </Link>

            <span className="text-stone-400">
              Total {summary.itemsCount} items in bag
            </span>
          </div>
        </div>

        {/* Right: Cart Summary Card */}
        <div className="lg:col-span-4 sticky top-24">
          <CartSummaryCard summary={summary} showCheckoutButton={true} />
        </div>
      </div>
    </div>
  );
};
