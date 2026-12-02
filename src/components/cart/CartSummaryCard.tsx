import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Lock } from 'lucide-react';
import { CartSummary } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { Button } from '../common/Button';
import { PromoCodeInput } from './PromoCodeInput';
import { FreeShippingBar } from './FreeShippingBar';
import { useCart } from '../../context/CartContext';

export interface CartSummaryCardProps {
  summary: CartSummary;
  showCheckoutButton?: boolean;
}

export const CartSummaryCard: React.FC<CartSummaryCardProps> = ({
  summary,
  showCheckoutButton = true,
}) => {
  const { applyPromoCode, removePromoCode } = useCart();

  return (
    <div className="bg-white rounded-2xl border border-stone-200/80 p-5 sm:p-6 shadow-sm space-y-5">
      <h3 className="text-base font-bold text-stone-900 font-serif pb-3 border-b border-stone-100">
        Order Summary
      </h3>

      {/* Free Shipping Progress */}
      <FreeShippingBar
        qualifies={summary.qualifiesForFreeShipping}
        amountNeeded={summary.amountNeededForFreeShipping}
        subtotal={summary.subtotal}
      />

      {/* Promo Code Input */}
      <div className="pt-1">
        <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
          Have a promotional voucher?
        </label>
        <PromoCodeInput
          appliedPromo={summary.appliedPromo}
          onApply={applyPromoCode}
          onRemove={removePromoCode}
        />
      </div>

      {/* Calculation Rows */}
      <div className="space-y-2.5 text-xs text-stone-600 pt-3 border-t border-stone-100">
        <div className="flex justify-between">
          <span>Subtotal ({summary.itemsCount} items)</span>
          <span className="font-semibold text-stone-800">{formatCurrency(summary.subtotal)}</span>
        </div>

        {summary.discount > 0 && (
          <div className="flex justify-between text-emerald-700 font-semibold">
            <span>Discount ({summary.appliedPromo?.code})</span>
            <span>-{formatCurrency(summary.discount)}</span>
          </div>
        )}

        <div className="flex justify-between">
          <span>Estimated Shipping</span>
          <span>
            {summary.shipping === 0 ? (
              <span className="text-emerald-700 font-semibold uppercase text-[11px]">Free</span>
            ) : (
              formatCurrency(summary.shipping)
            )}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Estimated Tax (8%)</span>
          <span>{formatCurrency(summary.tax)}</span>
        </div>

        <div className="flex justify-between items-baseline pt-3 border-t border-stone-200 text-sm font-bold text-stone-900">
          <span>Total</span>
          <span className="text-xl text-emerald-800 font-serif">{formatCurrency(summary.total)}</span>
        </div>
      </div>

      {/* Checkout Button */}
      {showCheckoutButton && (
        <div className="space-y-3 pt-2">
          <Link to="/checkout" className="block">
            <Button
              variant="primary"
              size="lg"
              className="w-full justify-center shadow-md font-semibold text-sm"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Proceed to Checkout
            </Button>
          </Link>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500">
            <Lock className="w-3.5 h-3.5 text-stone-400" />
            <span>256-bit Bank Grade SSL Encryption</span>
          </div>
        </div>
      )}
    </div>
  );
};
