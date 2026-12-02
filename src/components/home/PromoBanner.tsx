import React from 'react';
import { Link } from 'react-router-dom';
import { Tag, Sparkles, ArrowRight, Copy } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const PromoBanner: React.FC = () => {
  const { success } = useToast();

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    success('Promo Code Copied!', `"${code}" is ready to be pasted at checkout.`);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-900 text-white p-6 sm:p-10 my-10 shadow-lg">
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-900/60 border border-emerald-400/30 text-emerald-200 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Special Reader Welcome Offer</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold font-serif leading-tight">
            Get 10% Off Your First Bookstore Order
          </h3>

          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-light">
            Use promo code <strong className="text-white font-mono bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/40">WELCOME10</strong> during checkout. Valid for all Hardcovers, Paperbacks, and Audiobooks.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <button
            onClick={() => handleCopyCode('WELCOME10')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Code</span>
          </button>

          <Link
            to="/books"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 text-stone-900 hover:bg-amber-300 font-bold text-xs transition-all shadow-md"
          >
            <span>Start Shopping</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
