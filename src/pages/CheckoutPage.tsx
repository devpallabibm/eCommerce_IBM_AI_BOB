import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { CheckoutFormData, Order } from '../types';
import { orderService } from '../services/orderService';
import { formatCurrency } from '../utils/formatters';
import { validateEmail, validateCardNumber, validateExpiryDate, validateCVV, validatePostalCode } from '../utils/validators';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Button } from '../components/common/Button';
import { AddressForm } from '../components/checkout/AddressForm';
import { ShippingMethodSelect } from '../components/checkout/ShippingMethodSelect';
import { PaymentForm } from '../components/checkout/PaymentForm';
import { OrderSuccessModal } from '../components/checkout/OrderSuccessModal';

export const CheckoutPage: React.FC = () => {
  const { items, summary, clearCart } = useCart();
  const { user } = useAuth();
  const { error } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<CheckoutFormData>({
    email: user?.email || '',
    phone: user?.phone || '',
    firstName: user?.name ? user.name.split(' ')[0] : '',
    lastName: user?.name ? user.name.split(' ').slice(1).join(' ') : '',
    street: user?.addresses[0]?.street || '',
    apartment: user?.addresses[0]?.apartment || '',
    city: user?.addresses[0]?.city || '',
    state: user?.addresses[0]?.state || '',
    postalCode: user?.addresses[0]?.postalCode || '',
    country: 'United States',
    shippingMethod: 'standard',
    paymentMethod: 'credit_card',
    cardNumber: '',
    cardHolder: user?.name || '',
    expiryDate: '',
    cvv: '',
    savePaymentInfo: true,
    saveAddress: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  // If cart is empty, redirect back
  if (items.length === 0 && !completedOrder) {
    return (
      <div className="py-12 text-center space-y-4">
        <h2 className="text-xl font-bold text-stone-900 font-serif">Your shopping bag is empty</h2>
        <p className="text-xs text-stone-500">Please add books to your bag before proceeding to checkout.</p>
        <Link to="/books">
          <Button variant="primary" size="sm">Browse Books</Button>
        </Link>
      </div>
    );
  }

  const handleFieldChange = (field: keyof CheckoutFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateForm = (): boolean => {
    const errs: Record<string, string> = {};

    if (!validateEmail(formData.email)) {
      errs.email = 'Valid email is required.';
    }
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required.';
    }
    if (!formData.firstName.trim()) {
      errs.firstName = 'First name is required.';
    }
    if (!formData.lastName.trim()) {
      errs.lastName = 'Last name is required.';
    }
    if (!formData.street.trim()) {
      errs.street = 'Street address is required.';
    }
    if (!formData.city.trim()) {
      errs.city = 'City is required.';
    }
    if (!formData.state.trim()) {
      errs.state = 'State is required.';
    }
    if (!validatePostalCode(formData.postalCode)) {
      errs.postalCode = 'Valid ZIP / postal code required.';
    }

    if (formData.paymentMethod === 'credit_card') {
      if (!formData.cardNumber || !validateCardNumber(formData.cardNumber)) {
        errs.cardNumber = 'Please enter a valid card number.';
      }
      if (!formData.cardHolder?.trim()) {
        errs.cardHolder = 'Cardholder name is required.';
      }
      if (!formData.expiryDate || !validateExpiryDate(formData.expiryDate)) {
        errs.expiryDate = 'Valid MM/YY required.';
      }
      if (!formData.cvv || !validateCVV(formData.cvv)) {
        errs.cvv = 'Valid 3 or 4-digit CVV required.';
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      error('Incomplete Checkout', 'Please check highlighted fields and try again.');
      return;
    }

    setIsSubmitting(true);
    try {
      const shippingAddress = {
        id: 'addr-checkout',
        fullName: `${formData.firstName} ${formData.lastName}`,
        street: formData.street,
        apartment: formData.apartment,
        city: formData.city,
        state: formData.state,
        postalCode: formData.postalCode,
        country: formData.country,
        phone: formData.phone,
      };

      const order = await orderService.createOrder({
        userId: user?.id,
        items,
        shippingAddress,
        billingAddress: shippingAddress,
        paymentMethod: formData.paymentMethod,
        subtotal: summary.subtotal,
        discount: summary.discount,
        tax: summary.tax,
        shippingFee: summary.shipping,
        total: summary.total,
      });

      setCompletedOrder(order);
      setIsSuccessModalOpen(true);
      clearCart();
    } catch (err) {
      error('Order Failed', 'Could not complete your purchase. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: 'Shopping Bag', path: '/cart' }, { label: 'Checkout' }]} />

      <div className="flex items-center justify-between pb-2 border-b border-stone-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 font-serif">
            Secure Checkout
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Complete your order with end-to-end 256-bit SSL encryption
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 font-semibold">
          <Lock className="w-4 h-4 text-emerald-600" />
          <span>Safe & Guaranteed</span>
        </div>
      </div>

      <form onSubmit={handlePlaceOrder}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form Steps */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-2xl border border-stone-200/80 shadow-sm space-y-8">
            <AddressForm
              formData={formData}
              onChange={handleFieldChange}
              errors={errors}
            />

            <div className="pt-2 border-t border-stone-100">
              <ShippingMethodSelect
                formData={formData}
                onChange={(method) => handleFieldChange('shippingMethod', method)}
                isFreeShipping={summary.qualifiesForFreeShipping}
              />
            </div>

            <div className="pt-2 border-t border-stone-100">
              <PaymentForm
                formData={formData}
                onChange={handleFieldChange}
                errors={errors}
              />
            </div>
          </div>

          {/* Right Column: Order Summary Preview */}
          <div className="lg:col-span-4 sticky top-24 space-y-4">
            <div className="bg-white rounded-2xl border border-stone-200/80 p-5 sm:p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-stone-900 font-serif uppercase tracking-wider pb-3 border-b border-stone-100">
                Order Review ({summary.itemsCount} items)
              </h3>

              {/* Items mini list */}
              <div className="space-y-3 max-h-56 overflow-y-auto pr-1 divide-y divide-stone-100">
                {items.map((item, idx) => (
                  <div key={idx} className="pt-2.5 first:pt-0 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5 truncate pr-2">
                      <img
                        src={item.book.coverImage}
                        alt={item.book.title}
                        className="w-8 h-12 object-cover rounded shadow-xs shrink-0"
                      />
                      <div className="truncate">
                        <p className="font-bold text-stone-900 truncate">{item.book.title}</p>
                        <p className="text-[10px] text-stone-400">
                          Qty: {item.quantity} • {item.selectedFormat}
                        </p>
                      </div>
                    </div>
                    <span className="font-semibold text-stone-800 shrink-0">
                      {formatCurrency(item.book.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Cost Calculation */}
              <div className="space-y-2 text-xs text-stone-600 pt-3 border-t border-stone-100">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-stone-800">{formatCurrency(summary.subtotal)}</span>
                </div>
                {summary.discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Discount ({summary.appliedPromo?.code})</span>
                    <span>-{formatCurrency(summary.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{summary.shipping === 0 ? 'FREE' : formatCurrency(summary.shipping)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax</span>
                  <span>{formatCurrency(summary.tax)}</span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-stone-200 text-sm font-bold text-stone-900">
                  <span>Total Due</span>
                  <span className="text-xl text-emerald-800 font-serif">{formatCurrency(summary.total)}</span>
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full justify-center shadow-lg text-sm font-bold"
                isLoading={isSubmitting}
              >
                Place Order ({formatCurrency(summary.total)})
              </Button>

              <div className="text-center text-[10px] text-stone-400 pt-1">
                By placing your order, you agree to BookHaven's terms and conditions.
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Order Complete Success Modal */}
      <OrderSuccessModal
        order={completedOrder}
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />
    </div>
  );
};
