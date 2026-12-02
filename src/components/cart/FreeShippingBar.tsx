import React from 'react';
import { Truck, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export const FreeShippingBar: React.FC<{
  qualifies: boolean;
  amountNeeded: number;
  subtotal: number;
  threshold?: number;
}> = ({ qualifies, amountNeeded, subtotal, threshold = 50 }) => {
  const percentage = Math.min(100, Math.round((subtotal / threshold) * 100));

  return (
    <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-xl p-3.5 space-y-2">
      <div className="flex items-center gap-2 text-xs font-semibold text-emerald-900">
        {qualifies ? (
          <>
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>You unlocked <strong>FREE Standard Shipping</strong> on this order!</span>
          </>
        ) : (
          <>
            <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              Add <strong>{formatCurrency(amountNeeded)}</strong> more to get <strong>FREE Shipping</strong>!
            </span>
          </>
        )}
      </div>

      <div className="w-full h-2 bg-emerald-200/60 rounded-full overflow-hidden">
        <div
          className="h-full bg-emerald-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
