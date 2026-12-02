import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, PackageCheck, Home, ArrowRight, Printer } from 'lucide-react';
import { Order } from '../types';
import { orderService } from '../services/orderService';
import { formatCurrency, formatDate } from '../utils/formatters';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';

export const OrderConfirmationPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    orderService.getOrderById(id).then((ord) => {
      setOrder(ord);
      setIsLoading(false);
    });
  }, [id]);

  if (isLoading) {
    return <div className="py-20 text-center text-xs text-stone-500">Retrieving order details...</div>;
  }

  if (!order) {
    return (
      <EmptyState
        type="orders"
        title="Order Not Found"
        description="We couldn't locate this order reference. Please check your order history."
        actionText="View My Orders"
        actionLink="/profile"
      />
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-6">
      <div className="bg-white rounded-3xl border border-stone-200/80 p-6 sm:p-10 shadow-sm text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-50">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div>
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Order Confirmed
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 font-serif mt-2">
            Order Receipt #{order.orderNumber}
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Placed on {formatDate(order.createdAt)} • Estimated delivery: <strong className="text-stone-800">{order.estimatedDelivery}</strong>
          </p>
        </div>

        {/* Items Summary Table */}
        <div className="text-left space-y-3 pt-4 border-t border-stone-100">
          <h3 className="text-xs font-bold text-stone-700 uppercase tracking-wider">
            Items Ordered
          </h3>

          <div className="divide-y divide-stone-100">
            {order.items.map((item, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <img
                    src={item.book.coverImage}
                    alt={item.book.title}
                    className="w-10 h-14 object-cover rounded shadow-xs"
                  />
                  <div>
                    <p className="font-bold text-stone-900 font-serif">{item.book.title}</p>
                    <p className="text-[11px] text-stone-400">
                      Qty: {item.quantity} • {item.selectedFormat}
                    </p>
                  </div>
                </div>
                <span className="font-bold text-stone-800">
                  {formatCurrency(item.book.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-stone-50 space-y-1.5 text-xs text-stone-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Discount</span>
                <span>-{formatCurrency(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping Fee</span>
              <span>{order.shippingFee === 0 ? 'FREE' : formatCurrency(order.shippingFee)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>{formatCurrency(order.tax)}</span>
            </div>
            <div className="flex justify-between font-bold text-stone-900 text-sm pt-2 border-t border-stone-200">
              <span>Total Paid</span>
              <span className="text-emerald-800 font-serif">{formatCurrency(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <Link to="/">
            <Button variant="secondary" className="w-full justify-center text-xs" leftIcon={<Home className="w-4 h-4" />}>
              Back to Home
            </Button>
          </Link>
          <Link to="/books">
            <Button variant="primary" className="w-full justify-center text-xs" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Browse More
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
