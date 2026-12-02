import React from 'react';
import { CheckoutFormData } from '../../types';
import { Input } from '../common/Input';

export interface AddressFormProps {
  formData: CheckoutFormData;
  onChange: (field: keyof CheckoutFormData, value: any) => void;
  errors: Record<string, string>;
}

export const AddressForm: React.FC<AddressFormProps> = ({ formData, onChange, errors }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-bold text-stone-900 font-serif uppercase tracking-wider">
        1. Contact Information
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <Input
          label="Email Address *"
          type="email"
          value={formData.email}
          onChange={(e) => onChange('email', e.target.value)}
          placeholder="your.email@example.com"
          error={errors.email}
          required
        />
        <Input
          label="Phone Number *"
          type="tel"
          value={formData.phone}
          onChange={(e) => onChange('phone', e.target.value)}
          placeholder="+1 (555) 000-0000"
          error={errors.phone}
          required
        />
      </div>

      <h3 className="text-sm font-bold text-stone-900 font-serif uppercase tracking-wider pt-4 border-t border-stone-100">
        2. Shipping Address
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <Input
          label="First Name *"
          value={formData.firstName}
          onChange={(e) => onChange('firstName', e.target.value)}
          placeholder="Jane"
          error={errors.firstName}
          required
        />
        <Input
          label="Last Name *"
          value={formData.lastName}
          onChange={(e) => onChange('lastName', e.target.value)}
          placeholder="Austen"
          error={errors.lastName}
          required
        />
      </div>

      <Input
        label="Street Address *"
        value={formData.street}
        onChange={(e) => onChange('street', e.target.value)}
        placeholder="123 Literary Way"
        error={errors.street}
        required
      />

      <Input
        label="Apartment, Suite, Unit (Optional)"
        value={formData.apartment || ''}
        onChange={(e) => onChange('apartment', e.target.value)}
        placeholder="Apt 4B"
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
        <Input
          label="City *"
          value={formData.city}
          onChange={(e) => onChange('city', e.target.value)}
          placeholder="New York"
          error={errors.city}
          required
        />
        <Input
          label="State / Province *"
          value={formData.state}
          onChange={(e) => onChange('state', e.target.value)}
          placeholder="NY"
          error={errors.state}
          required
        />
        <div className="col-span-2 sm:col-span-1">
          <Input
            label="Postal / ZIP Code *"
            value={formData.postalCode}
            onChange={(e) => onChange('postalCode', e.target.value)}
            placeholder="10001"
            error={errors.postalCode}
            required
          />
        </div>
      </div>

      <div className="pt-2">
        <label className="flex items-center gap-2 cursor-pointer text-xs text-stone-700">
          <input
            type="checkbox"
            checked={formData.saveAddress}
            onChange={(e) => onChange('saveAddress', e.target.checked)}
            className="w-4 h-4 text-emerald-600 rounded border-stone-300 focus:ring-emerald-500"
          />
          <span>Save this shipping address for future orders</span>
        </label>
      </div>
    </div>
  );
};
