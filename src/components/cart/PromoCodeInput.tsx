import React, { useState } from 'react';
import { Tag, Check, X, Loader2 } from 'lucide-react';
import { PromoCode } from '../../types';
import { Button } from '../common/Button';

export interface PromoCodeInputProps {
  appliedPromo?: PromoCode | null;
  onApply: (code: string) => Promise<{ success: boolean; message: string }>;
  onRemove: () => void;
}

export const PromoCodeInput: React.FC<PromoCodeInputProps> = ({
  appliedPromo,
  onApply,
  onRemove,
}) => {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    setIsLoading(true);
    try {
      const res = await onApply(code);
      if (res.success) {
        setCode('');
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (appliedPromo) {
    return (
      <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs animate-fade-in">
        <div className="flex items-center gap-2">
          <Tag className="w-4 h-4 text-emerald-600" />
          <div>
            <span className="font-bold text-emerald-900">{appliedPromo.code}</span>
            <p className="text-[11px] text-emerald-700">{appliedPromo.description}</p>
          </div>
        </div>
        <button
          onClick={onRemove}
          className="p-1 rounded-lg text-emerald-800 hover:bg-emerald-100 hover:text-rose-600 transition-colors"
          aria-label="Remove promo code"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Tag className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="Promo code (e.g. WELCOME10)"
            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-stone-300 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 uppercase tracking-wider outline-none"
          />
        </div>
        <Button
          type="submit"
          variant="secondary"
          size="sm"
          disabled={!code.trim() || isLoading}
          className="shrink-0"
        >
          {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Apply'}
        </Button>
      </div>
      <p className="text-[11px] text-stone-400">
        Try promo: <span className="font-mono text-emerald-700 font-semibold cursor-pointer" onClick={() => setCode('WELCOME10')}>WELCOME10</span> or <span className="font-mono text-emerald-700 font-semibold cursor-pointer" onClick={() => setCode('BOOKWORM20')}>BOOKWORM20</span>
      </p>
    </form>
  );
};
