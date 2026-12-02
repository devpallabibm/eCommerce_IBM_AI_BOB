import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ShoppingBag,
  Heart,
  User as UserIcon,
  Menu,
  Sparkles,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { SearchBar } from './SearchBar';

export interface NavbarProps {
  onOpenMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileMenu }) => {
  const { summary, setIsCartOpen } = useCart();
  const { wishlist } = useWishlist();
  const { user, isAuthenticated, logout } = useAuth();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs transition-all">
      {/* Top micro promotion bar */}
      <div className="bg-emerald-900 text-emerald-100 text-[11px] py-1.5 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
        <span>
          Free express courier shipping on all orders over $50 | Use code{' '}
          <strong className="text-white font-mono bg-emerald-800 px-1 rounded">WELCOME10</strong>
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Left: Mobile hamburger & Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenMobileMenu}
              className="lg:hidden p-2 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 focus:outline-none"
              aria-label="Open mobile menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-serif font-black text-lg shadow-sm group-hover:bg-emerald-700 transition-colors">
                B
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black font-serif text-stone-900 tracking-tight leading-none">
                  BookHaven
                </span>
                <span className="text-[10px] tracking-widest text-emerald-700 uppercase font-bold">
                  Bookstore
                </span>
              </div>
            </Link>
          </div>

          {/* Center Search Bar */}
          <div className="hidden sm:block flex-1 max-w-md mx-2">
            <SearchBar />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-stone-700">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? 'text-emerald-700 font-bold'
                  : 'hover:text-emerald-700 transition-colors'
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/books"
              className={({ isActive }) =>
                isActive
                  ? 'text-emerald-700 font-bold'
                  : 'hover:text-emerald-700 transition-colors'
              }
            >
              All Books
            </NavLink>
            <NavLink
              to="/books?category=Sci-Fi%20%26%20Fantasy"
              className="hover:text-emerald-700 transition-colors"
            >
              Sci-Fi & Fantasy
            </NavLink>
            <NavLink
              to="/books?category=Technology%20%26%20Coding"
              className="hover:text-emerald-700 transition-colors"
            >
              Technology
            </NavLink>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-2 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
              aria-label="Wishlist"
              title="Saved Books"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Shopping Cart Trigger */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
              aria-label="Open Cart Bag"
              title="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {summary.itemsCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                  {summary.itemsCount}
                </span>
              )}
            </button>

            {/* User Account / Profile Button with dropdown */}
            <div className="relative">
              {isAuthenticated && user ? (
                <div className="flex items-center">
                  <button
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                    className="flex items-center gap-1.5 p-1 rounded-full hover:ring-2 hover:ring-emerald-500 transition-all"
                    aria-label="User profile menu"
                  >
                    <img
                      src={
                        user.avatar ||
                        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100'
                      }
                      alt={user.name}
                      className="w-7 h-7 rounded-full object-cover border border-stone-200"
                    />
                    <ChevronDown className="w-3.5 h-3.5 text-stone-400 hidden sm:block" />
                  </button>

                  {isProfileDropdownOpen && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-stone-200 py-1.5 z-50 animate-slide-down">
                      <div className="px-3.5 py-2 border-b border-stone-100">
                        <p className="text-xs font-bold text-stone-900 truncate">{user.name}</p>
                        <p className="text-[10px] text-stone-400 truncate">{user.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setIsProfileDropdownOpen(false)}
                        className="block px-3.5 py-2 text-xs text-stone-700 hover:bg-stone-50 font-medium"
                      >
                        Profile & Orders
                      </Link>
                      <button
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          logout();
                        }}
                        className="w-full text-left px-3.5 py-2 text-xs text-rose-600 hover:bg-rose-50 font-medium flex items-center gap-2"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-stone-700 hover:text-emerald-700 hover:bg-emerald-50 transition-colors border border-stone-200"
                >
                  <UserIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">Sign In</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Search Bar below navbar on small phones */}
        <div className="sm:hidden pb-3">
          <SearchBar />
        </div>
      </div>
    </header>
  );
};
