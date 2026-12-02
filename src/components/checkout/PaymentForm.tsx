import React from 'react';
import { CreditCard, ShieldCheck, Lock } from 'lucide-react';
import { CheckoutFormData, PaymentMethod } from '../../types';
import { Input } from '../common/Input';

export interface PaymentFormProps {
  formData: CheckoutFormData;
  onChange: (field: keyof CheckoutFormData, value: any) => void;
  errors: Record<string, string>;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({ formData, onChange, errors }) => {
  const methods: { id: PaymentMethod; label: string; icon: string }[] = [
    { id: 'credit_card', label: 'Credit / Debit Card', icon: '💳' },
    { id: 'paypal', label: 'PayPal', icon: '🅿️' },
    { id: 'apple_pay', label: 'Apple Pay', icon: '🍎' },
    { id: 'cash_on_delivery', label: 'Cash on Delivery', icon: '💵' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-stone-900 font-serif uppercase tracking-wider">
          4. Payment Details
        </h3>
        <div className="flex items-center gap-1 text-[11px] text-emerald-700 font-semibold">
          <Lock className="w-3.5 h-3.5" />
          <span>Encrypted Checkout</span>
        </div>
      </div>

      {/* Payment Method Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {methods.map((method) => {
          const isSelected = formData.paymentMethod === method.id;
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => onChange('paymentMethod', method.id)}
              className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-1.5 transition-all ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-600'
                  : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
              }`}
            >
              <span className="text-base">{method.icon}</span>
              <span className="text-center text-[11px]">{method.label}</span>
            </button>
          );
        })}
      </div>

      {/* Conditional Form fields based on payment method */}
      {formData.paymentMethod === 'credit_card' && (
        <div className="bg-stone-50 p-4 sm:p-5 rounded-2xl border border-stone-200 space-y-3.5 animate-fade-in">
          <Input
            label="Card Number *"
            value={formData.cardNumber || ''}
            onChange={(e) => {
              // format with spaces
              const raw = e.target.value.replace(/\D/g, '').substring(0, 16);
              const formatted = raw.replace(/(\d{4})(?=\d)/g, '$1 ');
              onChange('cardNumber', formatted);
            }}
            placeholder="4242 4242 4242 4242"
            maxLength={19}
            leftIcon={<CreditCard className="w-4 h-4" />}
            error={errors.cardNumber}
            required
          />

          <Input
            label="Cardholder Full Name *"
            value={formData.cardHolder || ''}
            onChange={(e) => onChange('cardHolder', e.target.value)}
            placeholder="Jane Austen"
            error={errors.cardHolder}
            required
          />

          <div className="grid grid-cols-2 gap-3.5">
            <Input
              label="Expiry Date *"
              value={formData.expiryDate || ''}
              onChange={(e) => {
                let v = e.target.value.replace(/\D/g, '').substring(0, 4);
                if (v.length >= 3) {
                  v = `${v.substring(0, 2)}/${v.substring(2)}`;
                }
                onChange('expiryDate', v);
              }}
              placeholder="MM/YY"
              maxLength={5}
              error={errors.expiryDate}
              required
            />
            <Input
              label="CVV / CVC *"
              type="password"
              value={formData.cvv || ''}
              onChange={(e) => onChange('cvv', e.target.value.replace(/\D/g, '').substring(0, 4))}
              placeholder="123"
              maxLength={4}
              error={errors.cvv}
              required
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer text-xs text-stone-700 pt-1">
            <input
              type="checkbox"
              checked={formData.savePaymentInfo}
              onChange={(e) => onChange('savePaymentInfo', e.target.checked)}
              className="w-4 h-4 text-emerald-600 rounded border-stone-300 focus:ring-emerald-500"
            />
            <span>Securely save card for 1-click checkout next time</span>
          </label>
        </div>
      )}

      {formData.paymentMethod === 'paypal' && (
        <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 space-y-2 animate-fade-in">
          <p className="font-semibold">You will be redirected to PayPal to complete your purchase safely.</p>
          <p className="text-blue-700">No payment details will be stored on our servers.</p>
        </div>
      )}

      {formData.paymentMethod === 'apple_pay' && (
        <div className="p-5 rounded-2xl bg-stone-100 border border-stone-300 text-xs text-stone-800 space-y-2 animate-fade-in">
          <p className="font-semibold">Confirm your purchase using Face ID / Touch ID on your Apple device.</p>
        </div>
      )}

      {formData.paymentMethod === 'cash_on_delivery' && (
        <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900 space-y-2 animate-fade-in">
          <p className="font-semibold">Pay with cash upon physical delivery at your doorstep.</p>
          <p className="text-amber-800">Please prepare exact cash amount to facilitate courier handover.</p>
        </div>
      )}
    </div>
  );
};
