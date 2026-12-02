import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, PackageCheck, ArrowRight, Printer, Home, ShoppingBag } from 'lucide-react';
import { Order } from '../../types';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { formatCurrency } from '../../utils/formatters';

export interface OrderSuccessModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ order, isOpen, onClose }) => {
  if (!order) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <div className="flex flex-col items-center text-center space-y-4">
        {/* Animated Celebration Icon */}
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center ring-8 ring-emerald-50">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div>
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Order Confirmed
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-serif mt-2">
            Thank you for your order!
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-1 max-w-md mx-auto">
            We've sent a detailed confirmation receipt to{' '}
            <span className="font-semibold text-stone-800">{order.shippingAddress.phone || 'your email'}</span>.
          </p>
        </div>

        {/* Order Details Badge Card */}
        <div className="w-full bg-stone-50 rounded-2xl p-4 sm:p-5 border border-stone-200 text-left space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-200 text-xs">
            <div>
              <p className="text-stone-400">Order Reference</p>
              <p className="font-bold text-stone-900 text-sm font-mono">{order.orderNumber}</p>
            </div>
            <div>
              <p className="text-stone-400">Estimated Delivery</p>
              <p className="font-bold text-emerald-700 text-sm">{order.estimatedDelivery}</p>
            </div>
            <div>
              <p className="text-stone-400">Total Charged</p>
              <p className="font-bold text-stone-900 text-sm">{formatCurrency(order.total)}</p>
            </div>
          </div>

          {/* Purchased Items Mini List */}
          <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 truncate pr-2">
                  <span className="font-semibold text-stone-800 truncate">
                    {item.quantity}x {item.book.title}
                  </span>
                  <span className="text-[10px] text-stone-400">({item.selectedFormat})</span>
                </div>
                <span className="font-medium text-stone-700 shrink-0">
                  {formatCurrency(item.book.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-stone-200 text-[11px] text-stone-500 flex items-center justify-between">
            <span>Delivering to: <strong className="text-stone-800">{order.shippingAddress.fullName}, {order.shippingAddress.city}</strong></span>
            <span className="font-mono text-stone-600">{order.trackingNumber}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full pt-2">
          <Link to="/" onClick={onClose} className="w-full">
            <Button variant="secondary" className="w-full justify-center" leftIcon={<Home className="w-4 h-4" />}>
              Back to Home
            </Button>
          </Link>
          <Link to="/books" onClick={onClose} className="w-full">
            <Button variant="primary" className="w-full justify-center" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Continue Reading
            </Button>
          </Link>
        </div>
      </div>
    </Modal>
  );
};
