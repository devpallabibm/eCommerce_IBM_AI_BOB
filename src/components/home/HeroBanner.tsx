import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, ShieldCheck, Truck, RefreshCw, BookOpen } from 'lucide-react';
import { Button } from '../common/Button';

export const HeroBanner: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-stone-900 via-stone-850 to-stone-900 text-white rounded-3xl p-6 sm:p-10 lg:p-16 my-4 shadow-xl border border-stone-800">
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-emerald-600/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-80 h-80 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column Text */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Autumn 2024 Collection</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-serif leading-[1.15] tracking-tight">
            Discover Stories That <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">Ignite Your Mind</span>
          </h1>

          <p className="text-sm sm:text-base text-stone-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
            Welcome to <strong className="text-white font-semibold">BookHaven</strong>. From thrilling page-turners and profound philosophies to cutting-edge technical treatises, find your next unforgettable journey.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
            <Link to="/books">
              <Button
                variant="primary"
                size="lg"
                className="bg-emerald-500 hover:bg-emerald-600 text-stone-950 font-bold px-7 shadow-lg shadow-emerald-900/30"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Browse All Books
              </Button>
            </Link>
            <Link to="/books?filter=bestseller">
              <Button
                variant="outline"
                size="lg"
                className="border-stone-700 bg-stone-800/80 text-stone-200 hover:bg-stone-700 hover:text-white"
              >
                Explore Bestsellers
              </Button>
            </Link>
          </div>

          {/* Key Value Badges */}
          <div className="grid grid-cols-3 gap-3 pt-6 border-t border-stone-800 text-xs text-stone-300">
            <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
              <div className="p-2 rounded-lg bg-stone-800 text-emerald-400">
                <Truck className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-white">Free Delivery</p>
                <p className="text-[10px] text-stone-400">On orders $50+</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
              <div className="p-2 rounded-lg bg-stone-800 text-amber-400">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-white">Authentic Prints</p>
                <p className="text-[10px] text-stone-400">100% Guaranteed</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
              <div className="p-2 rounded-lg bg-stone-800 text-blue-400">
                <RefreshCw className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-white">30-Day Returns</p>
                <p className="text-[10px] text-stone-400">Hassle-free policy</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column Featured Visual Showcase */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-sm">
            {/* Book showcase stack */}
            <div className="relative mx-auto w-60 sm:w-72 aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 group">
              <img
                src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800"
                alt="Book of the month"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent flex flex-col justify-end p-5">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                  Featured Novel
                </span>
                <h3 className="text-lg font-bold font-serif text-white">
                  The Echo of Silent Stars
                </h3>
                <p className="text-xs text-stone-300">By Seraphina Vance</p>
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/10">
                  <span className="text-base font-bold text-emerald-300">$24.99</span>
                  <Link
                    to="/books/book-1"
                    className="text-xs font-semibold text-white bg-emerald-600 px-3 py-1 rounded-md hover:bg-emerald-500 transition-colors"
                  >
                    View Book
                  </Link>
                </div>
              </div>
            </div>

            {/* Floating floating card badge */}
            <div className="absolute -bottom-4 -left-4 sm:-left-8 bg-stone-800/90 backdrop-blur-md border border-stone-700 p-3 rounded-xl shadow-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold font-serif text-base">
                ★ 4.9
              </div>
              <div className="text-xs">
                <p className="font-bold text-white">Reader's Choice 2024</p>
                <p className="text-stone-400">Over 10,000+ sold</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
