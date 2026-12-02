import React from 'react';
import { Truck, Zap, ShieldCheck } from 'lucide-react';
import { CheckoutFormData } from '../../types';

export interface ShippingMethodSelectProps {
  formData: CheckoutFormData;
  onChange: (method: 'standard' | 'express' | 'overnight') => void;
  isFreeShipping: boolean;
}

export const ShippingMethodSelect: React.FC<ShippingMethodSelectProps> = ({
  formData,
  onChange,
  isFreeShipping,
}) => {
  const methods = [
    {
      id: 'standard',
      title: 'Standard Courier Delivery',
      time: '3-5 Business Days',
      price: isFreeShipping ? 'FREE' : '$4.99',
      icon: <Truck className="w-5 h-5 text-emerald-600" />,
    },
    {
      id: 'express',
      title: 'Priority Air Express',
      time: '2 Business Days',
      price: '$11.99',
      icon: <Zap className="w-5 h-5 text-amber-500" />,
    },
    {
      id: 'overnight',
      title: 'Next-Day Guaranteed',
      time: '1 Business Day',
      price: '$19.99',
      icon: <ShieldCheck className="w-5 h-5 text-indigo-600" />,
    },
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-stone-900 font-serif uppercase tracking-wider">
        3. Delivery Method
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {methods.map((method) => {
          const isSelected = formData.shippingMethod === method.id;
          return (
            <label
              key={method.id}
              onClick={() => onChange(method.id as any)}
              className={`p-3.5 rounded-xl border flex flex-col justify-between cursor-pointer transition-all ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600 shadow-sm'
                  : 'border-stone-200 bg-white hover:border-stone-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-lg bg-white border border-stone-200 shadow-xs">
                  {method.icon}
                </div>
                <span className="text-xs font-bold text-stone-900">{method.price}</span>
              </div>

              <div>
                <p className="text-xs font-bold text-stone-900">{method.title}</p>
                <p className="text-[11px] text-stone-500">{method.time}</p>
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
};
