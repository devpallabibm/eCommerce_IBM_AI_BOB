import React from 'react';
import { Link } from 'react-router-dom';
import { X, BookOpen, Flame, Heart, ShoppingBag, User, LogIn, Sparkles, HelpCircle } from 'lucide-react';
import { mockCategories } from '../data/mockCategories';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Button } from '../components/common/Button';

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { wishlist } = useWishlist();
  const { summary } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 left-0 max-w-full flex pr-10">
        <div className="w-screen max-w-xs bg-white shadow-2xl flex flex-col justify-between animate-slide-up">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100 bg-stone-50">
            <Link to="/" onClick={onClose} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-serif font-black text-base shadow-sm">
                B
              </div>
              <span className="text-base font-bold text-stone-900 font-serif tracking-tight">
                BookHaven
              </span>
            </Link>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Links Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {/* User status box */}
            {isAuthenticated && user ? (
              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center gap-3">
                <img
                  src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100'}
                  alt={user.name}
                  className="w-10 h-10 rounded-full object-cover border"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-stone-900 truncate">{user.name}</p>
                  <p className="text-[11px] text-stone-500 truncate">{user.email}</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link to="/login" onClick={onClose}>
                  <Button variant="primary" size="sm" className="w-full text-xs">
                    Sign In
                  </Button>
                </Link>
                <Link to="/register" onClick={onClose}>
                  <Button variant="outline" size="sm" className="w-full text-xs">
                    Register
                  </Button>
                </Link>
              </div>
            )}

            {/* Quick Navigation */}
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest px-2 mb-1">
                Navigation
              </p>
              <Link
                to="/books"
                onClick={onClose}
                className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-stone-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
              >
                <BookOpen className="w-4 h-4 text-emerald-600" />
                <span>All Books Catalog</span>
              </Link>
              <Link
                to="/books?filter=bestseller"
                onClick={onClose}
                className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-stone-700 hover:bg-amber-50 hover:text-amber-800 transition-colors"
              >
                <Flame className="w-4 h-4 text-amber-500" />
                <span>Bestsellers</span>
              </Link>
              <Link
                to="/wishlist"
                onClick={onClose}
                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-stone-700 hover:bg-rose-50 hover:text-rose-800 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Heart className="w-4 h-4 text-rose-500" />
                  <span>My Wishlist</span>
                </div>
                {wishlist.length > 0 && (
                  <span className="text-[10px] font-bold bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <Link
                to="/cart"
                onClick={onClose}
                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-stone-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-4 h-4 text-emerald-600" />
                  <span>Shopping Bag</span>
                </div>
                {summary.itemsCount > 0 && (
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                    {summary.itemsCount}
                  </span>
                )}
              </Link>
              {isAuthenticated && (
                <Link
                  to="/profile"
                  onClick={onClose}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-stone-700 hover:bg-stone-100 transition-colors"
                >
                  <User className="w-4 h-4 text-stone-600" />
                  <span>Account & Order History</span>
                </Link>
              )}
            </div>

            {/* Popular Genres */}
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest px-2 mb-1">
                Popular Genres
              </p>
              {mockCategories.slice(0, 6).map((cat) => (
                <Link
                  key={cat.id}
                  to={`/books?category=${encodeURIComponent(cat.name)}`}
                  onClick={onClose}
                  className="flex items-center justify-between px-3 py-1.5 rounded-lg text-xs text-stone-600 hover:text-emerald-700 hover:bg-stone-50 transition-colors"
                >
                  <span>{cat.name}</span>
                  <span className="text-[10px] text-stone-400 font-mono">{cat.bookCount}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Footer Action */}
          {isAuthenticated && (
            <div className="p-4 border-t border-stone-100 bg-stone-50">
              <Button
                variant="ghost"
                size="sm"
                className="w-full text-xs text-rose-600 hover:bg-rose-50"
                onClick={() => {
                  logout();
                  onClose();
                }}
              >
                Sign Out of Account
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
