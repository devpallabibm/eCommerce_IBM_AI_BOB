import React from 'react';
import { Minus, Plus } from 'lucide-react';

export interface QuantitySelectorProps {
  quantity: number;
  min?: number;
  max?: number;
  onChange: (newQuantity: number) => void;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  min = 1,
  max = 99,
  onChange,
  size = 'md',
  disabled = false,
}) => {
  const handleDecrement = () => {
    if (quantity > min && !disabled) {
      onChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < max && !disabled) {
      onChange(quantity + 1);
    }
  };

  const sizes = {
    sm: 'h-8 text-xs',
    md: 'h-10 text-sm',
    lg: 'h-12 text-base',
  };

  const buttonSizes = {
    sm: 'w-7 h-7',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };

  return (
    <div
      className={`inline-flex items-center rounded-lg border border-stone-200 bg-white shadow-sm overflow-hidden select-none ${sizes[size]}`}
    >
      <button
        type="button"
        onClick={handleDecrement}
        disabled={quantity <= min || disabled}
        className={`flex items-center justify-center text-stone-600 hover:bg-stone-100 hover:text-stone-900 active:bg-stone-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors ${buttonSizes[size]}`}
        aria-label="Decrease quantity"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>

      <span className="min-w-[2.25rem] text-center font-semibold text-stone-800 px-1">
        {quantity}
      </span>

      <button
        type="button"
        onClick={handleIncrement}
        disabled={quantity >= max || disabled}
        className={`flex items-center justify-center text-stone-600 hover:bg-stone-100 hover:text-stone-900 active:bg-stone-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors ${buttonSizes[size]}`}
        aria-label="Increase quantity"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
