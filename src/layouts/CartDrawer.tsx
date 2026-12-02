import React from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatters';
import { CartItem } from '../types';
import { Button } from '../components/common/Button';
import { CartItemRow } from '../components/cart/CartItemRow';
import { FreeShippingBar } from '../components/cart/FreeShippingBar';

export const CartDrawer: React.FC = () => {
  const { items, summary, isCartOpen, setIsCartOpen } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between animate-slide-up sm:animate-fade-in">
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 bg-stone-50/50">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-emerald-700" />
              <h2 className="text-base font-bold text-stone-900 font-serif">
                Shopping Bag ({summary.itemsCount})
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body - Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <FreeShippingBar
              qualifies={summary.qualifiesForFreeShipping}
              amountNeeded={summary.amountNeededForFreeShipping}
              subtotal={summary.subtotal}
            />

            {items.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-stone-900 font-serif">Your bag is empty</h3>
                <p className="text-xs text-stone-500 max-w-xs mx-auto">
                  Explore our curated book collection and find your next favorite read.
                </p>
                <div className="pt-2">
                  <Link to="/books" onClick={() => setIsCartOpen(false)}>
                    <Button variant="primary" size="sm">
                      Browse Bookstore
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-stone-100">
                {items.map((item: CartItem) => (
                  <CartItemRow
                    key={`${item.book.id}-${item.selectedFormat}`}
                    item={item}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Drawer Footer - Totals & CTA */}
          {items.length > 0 && (
            <div className="p-6 bg-stone-50 border-t border-stone-200/80 space-y-3">
              <div className="space-y-1.5 text-xs text-stone-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-stone-800">
                    {formatCurrency(summary.subtotal)}
                  </span>
                </div>
                {summary.discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Discount</span>
                    <span>-{formatCurrency(summary.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{summary.shipping === 0 ? 'FREE' : formatCurrency(summary.shipping)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-stone-900 pt-2 border-t border-stone-200">
                  <span>Estimated Total</span>
                  <span className="text-emerald-800 font-serif">
                    {formatCurrency(summary.total)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  to="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="block"
                >
                  <Button variant="outline" size="md" className="w-full justify-center text-xs">
                    View Full Bag
                  </Button>
                </Link>

                <Link
                  to="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="block"
                >
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full justify-center text-xs font-semibold"
                    rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  >
                    Checkout
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
