import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ShieldCheck, Heart, Mail, Phone, MapPin, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-14 pb-8 border-t border-stone-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-stone-800">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 text-stone-950 flex items-center justify-center font-serif font-black text-lg">
                B
              </div>
              <span className="text-xl font-bold font-serif text-white tracking-tight">
                BookHaven
              </span>
            </Link>

            <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
              BookHaven is an independent sanctuary for bibliophiles, thinkers, and explorers. We curate and deliver exceptional literature, rare editions, and modern classics worldwide with ethical packaging.
            </p>

            <div className="space-y-1.5 text-xs text-stone-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>452 Literary Avenue, Soho, NY 10012</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>+1 (800) 555-READ (7323)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>concierge@bookhaven.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-serif">
              Explore Bookstore
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/books" className="hover:text-emerald-400 transition-colors">
                  All Books
                </Link>
              </li>
              <li>
                <Link to="/books?filter=bestseller" className="hover:text-emerald-400 transition-colors">
                  Bestsellers
                </Link>
              </li>
              <li>
                <Link to="/books?category=Sci-Fi%20%26%20Fantasy" className="hover:text-emerald-400 transition-colors">
                  Sci-Fi & Fantasy
                </Link>
              </li>
              <li>
                <Link to="/books?category=Technology%20%26%20Coding" className="hover:text-emerald-400 transition-colors">
                  Technology & AI
                </Link>
              </li>
              <li>
                <Link to="/books?category=Biography" className="hover:text-emerald-400 transition-colors">
                  Biographies & Memoirs
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-serif">
              Customer Care
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/cart" className="hover:text-emerald-400 transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-emerald-400 transition-colors">
                  Reading Wishlist
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-emerald-400 transition-colors">
                  Order Tracking
                </Link>
              </li>
              <li>
                <a href="#shipping" className="hover:text-emerald-400 transition-colors">
                  Shipping & Customs
                </a>
              </li>
              <li>
                <a href="#returns" className="hover:text-emerald-400 transition-colors">
                  30-Day Hassle-Free Returns
                </a>
              </li>
            </ul>
          </div>

          {/* Trust & Guarantee */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-serif">
              Reader Promise
            </h4>
            <div className="space-y-2.5 text-xs text-stone-400">
              <div className="p-3 bg-stone-800/80 rounded-xl border border-stone-700/80 space-y-1">
                <span className="font-bold text-white flex items-center gap-1.5 text-[11px]">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  100% Authentic Editions
                </span>
                <p className="text-[10px] text-stone-400">
                  Direct publisher provenance, acid-free archival paper prints.
                </p>
              </div>

              <div className="p-3 bg-stone-800/80 rounded-xl border border-stone-700/80 space-y-1">
                <span className="font-bold text-white flex items-center gap-1.5 text-[11px]">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Eco-Friendly Packaging
                </span>
                <p className="text-[10px] text-stone-400">
                  Zero plastic, 100% biodegradable protective boxes.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & payment methods */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} BookHaven eCommerce Inc. All rights reserved.</p>

          <div className="flex items-center gap-3 text-stone-400 text-sm">
            <span>💳 Visa</span>
            <span>💳 Mastercard</span>
            <span>🅿️ PayPal</span>
            <span>🍎 Apple Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
