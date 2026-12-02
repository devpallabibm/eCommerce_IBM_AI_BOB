import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User as UserIcon,
  Package,
  MapPin,
  LogOut,
  Plus,
  Trash2,
  Clock,
  Truck,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/orderService';
import { Order, Address } from '../types';
import { formatCurrency, formatDate } from '../utils/formatters';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';

export const ProfilePage: React.FC = () => {
  const { user, isAuthenticated, logout, addAddress, removeAddress, setDefaultAddress } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'account'>('orders');
  const [isAddAddressOpen, setIsAddAddressOpen] = useState(false);
  const [newAddr, setNewAddr] = useState({
    fullName: user?.name || '',
    street: '',
    apartment: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
    phone: user?.phone || '',
    isDefault: false,
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated && !user) {
      // User can still explore or login
    }
    const userOrders = orderService.getUserOrders();
    setOrders(userOrders);
  }, [isAuthenticated, user]);

  if (!isAuthenticated || !user) {
    return (
      <div className="py-12 text-center space-y-4 max-w-md mx-auto">
        <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
          <UserIcon className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-stone-900 font-serif">Sign in to view your profile</h2>
        <p className="text-xs text-stone-500">
          Access your past orders, manage delivery addresses, and track shipments in real time.
        </p>
        <div className="pt-2">
          <Link to="/login">
            <Button variant="primary" size="md">
              Sign In to BookHaven
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.fullName || !newAddr.street || !newAddr.city || !newAddr.postalCode) return;
    addAddress(newAddr);
    setIsAddAddressOpen(false);
    setNewAddr({
      fullName: user.name,
      street: '',
      apartment: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'United States',
      phone: user.phone || '',
      isDefault: false,
    });
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'Delivered':
        return <Badge variant="emerald">Delivered</Badge>;
      case 'Shipped':
        return <Badge variant="blue">Shipped</Badge>;
      case 'Cancelled':
        return <Badge variant="rose">Cancelled</Badge>;
      case 'Processing':
      default:
        return <Badge variant="amber">Processing</Badge>;
    }
  };

  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: 'My Account' }]} />

      {/* User Header Profile Card */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <img
            src={
              user.avatar ||
              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
            }
            alt={user.name}
            className="w-20 h-20 rounded-full object-cover border-2 border-emerald-600 shadow-md"
          />
          <div>
            <h1 className="text-2xl font-bold text-stone-900 font-serif">{user.name}</h1>
            <p className="text-xs text-stone-500">{user.email}</p>
            <div className="flex items-center gap-2 mt-2 justify-center sm:justify-start">
              <span className="text-[11px] bg-emerald-50 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
                ★ BookHaven Gold Reader
              </span>
              <span className="text-xs text-stone-400">
                Joined {formatDate(user.createdAt)}
              </span>
            </div>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            logout();
            navigate('/');
          }}
          leftIcon={<LogOut className="w-3.5 h-3.5 text-rose-600" />}
          className="text-rose-600 hover:bg-rose-50 border-rose-200"
        >
          Sign Out
        </Button>
      </div>

      {/* Profile Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-stone-200 pb-2">
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            activeTab === 'orders'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Order History ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('addresses')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            activeTab === 'addresses'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>Address Book ({user.addresses.length})</span>
        </button>
      </div>

      {/* Tab 1: Orders History */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-200/80 p-8 text-center space-y-3">
              <Package className="w-10 h-10 text-stone-400 mx-auto" />
              <h3 className="text-base font-bold text-stone-900 font-serif">No orders yet</h3>
              <p className="text-xs text-stone-500">
                You haven't placed any book orders yet. Browse our collection to make your first purchase!
              </p>
              <div className="pt-2">
                <Link to="/books">
                  <Button variant="primary" size="sm">
                    Explore Books
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-stone-200/80 p-5 sm:p-6 shadow-sm space-y-4 animate-fade-in"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-100 text-xs">
                  <div>
                    <span className="text-stone-400">Order Reference</span>
                    <p className="font-bold text-stone-900 font-mono text-sm">{order.orderNumber}</p>
                  </div>
                  <div>
                    <span className="text-stone-400">Date Placed</span>
                    <p className="font-semibold text-stone-800">{formatDate(order.createdAt)}</p>
                  </div>
                  <div>
                    <span className="text-stone-400">Total Charged</span>
                    <p className="font-bold text-stone-900 font-serif">{formatCurrency(order.total)}</p>
                  </div>
                  <div>
                    <span className="text-stone-400">Status</span>
                    <div className="mt-0.5">{getStatusBadge(order.status)}</div>
                  </div>
                </div>

                {/* Items in this order */}
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.book.coverImage}
                          alt={item.book.title}
                          className="w-10 h-14 object-cover rounded shadow-xs"
                        />
                        <div>
                          <Link
                            to={`/books/${item.book.id}`}
                            className="font-bold text-stone-900 hover:text-emerald-700 font-serif"
                          >
                            {item.book.title}
                          </Link>
                          <p className="text-[11px] text-stone-500">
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

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-stone-100 text-[11px] text-stone-500">
                  <div className="flex items-center gap-2">
                    <Truck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Est. Delivery: <strong className="text-stone-800">{order.estimatedDelivery}</strong></span>
                  </div>
                  <span className="font-mono text-stone-600">Track: {order.trackingNumber}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Addresses */}
      {activeTab === 'addresses' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-stone-900 font-serif">Saved Delivery Addresses</h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsAddAddressOpen(true)}
              leftIcon={<Plus className="w-3.5 h-3.5" />}
            >
              Add New Address
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {user.addresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-sm space-y-3 relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold text-stone-900 font-serif">{addr.fullName}</h4>
                    {addr.isDefault && (
                      <Badge variant="emerald" size="sm">
                        Default
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {addr.street} {addr.apartment && `(${addr.apartment})`}
                    <br />
                    {addr.city}, {addr.state} {addr.postalCode}
                    <br />
                    {addr.country}
                    <br />
                    Phone: {addr.phone}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-stone-100 text-xs">
                  {!addr.isDefault ? (
                    <button
                      onClick={() => setDefaultAddress(addr.id)}
                      className="text-emerald-700 hover:underline font-semibold"
                    >
                      Set as Default
                    </button>
                  ) : (
                    <span className="text-emerald-700 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Primary
                    </span>
                  )}

                  <button
                    onClick={() => removeAddress(addr.id)}
                    className="text-stone-400 hover:text-rose-600 p-1 rounded transition-colors"
                    aria-label="Delete address"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Address Modal */}
      <Modal
        isOpen={isAddAddressOpen}
        onClose={() => setIsAddAddressOpen(false)}
        title="Add Delivery Address"
      >
        <form onSubmit={handleAddAddressSubmit} className="space-y-4">
          <Input
            label="Full Name *"
            value={newAddr.fullName}
            onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })}
            placeholder="Eleanor Sterling"
            required
          />

          <Input
            label="Street Address *"
            value={newAddr.street}
            onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })}
            placeholder="742 Evergreen Terrace"
            required
          />

          <Input
            label="Apartment, Suite (Optional)"
            value={newAddr.apartment}
            onChange={(e) => setNewAddr({ ...newAddr, apartment: e.target.value })}
            placeholder="Apt 4B"
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="City *"
              value={newAddr.city}
              onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
              placeholder="Portland"
              required
            />
            <Input
              label="State / Province *"
              value={newAddr.state}
              onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
              placeholder="OR"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="ZIP / Postal Code *"
              value={newAddr.postalCode}
              onChange={(e) => setNewAddr({ ...newAddr, postalCode: e.target.value })}
              placeholder="97201"
              required
            />
            <Input
              label="Phone Number *"
              value={newAddr.phone}
              onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
              placeholder="+1 (555) 000-0000"
              required
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer text-xs text-stone-700 pt-1">
            <input
              type="checkbox"
              checked={newAddr.isDefault}
              onChange={(e) => setNewAddr({ ...newAddr, isDefault: e.target.checked })}
              className="w-4 h-4 text-emerald-600 rounded border-stone-300"
            />
            <span>Set as default shipping address</span>
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsAddAddressOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Address
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
