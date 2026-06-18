import React, { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { PackageCheck, ArrowLeft, Clock, DollarSign } from 'lucide-react';

export const Orders: React.FC = () => {
  const { orders, fetchOrders, setActiveTab, ordersLoading } = useStore();

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return (
    <div className="space-y-8 animate-fade-in">
      <button
        onClick={() => setActiveTab('catalog')}
        className="flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Catalog</span>
      </button>

      <div className="border-b border-[#222226] pb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Order Repository</h1>
          <p className="text-xs text-zinc-400 mt-1">Archive of your confirmed premium purchases</p>
        </div>
        <div className="text-xs text-zinc-400">
          Showing <strong className="text-white">{orders.length}</strong> dispatches
        </div>
      </div>

      {ordersLoading ? (
        <div className="py-20 text-center text-zinc-500 text-xs uppercase tracking-widest">
          Retrieving secure order history...
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-[#121214] border border-[#222226] rounded-2xl p-16 text-center space-y-4">
          <div className="w-16 h-16 bg-[#18181b] rounded-full flex items-center justify-center mx-auto text-zinc-500">
            <PackageCheck className="w-8 h-8" />
          </div>
          <h3 className="text-base font-bold text-white uppercase tracking-wider">No Orders Placed Yet</h3>
          <p className="text-xs text-zinc-500 max-w-sm mx-auto">
            Your dispatch archive is currently empty. Explore our signature autumn/winter catalog to initiate your first purchase.
          </p>
          <button
            onClick={() => setActiveTab('catalog')}
            className="bg-[#2e3d30] text-[#a3e6b5] hover:bg-[#3e6b4e] hover:text-white text-xs uppercase tracking-wider px-6 py-2.5 rounded font-semibold transition-colors cursor-pointer mt-4"
          >
            Explore Releases
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order, index) => (
            <div key={order._id || index} className="bg-[#121214] border border-[#222226] rounded-xl overflow-hidden shadow-lg">
              {/* Order Header bar */}
              <div className="p-6 bg-[#18181b] border-b border-[#222226] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      Dispatch #{order._id?.slice(-8) || 'ORD-9923'}
                    </span>
                    <span className="bg-[#2e3d30] text-[#a3e6b5] text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded">
                      Confirmed Paid
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-zinc-500">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{new Date(order.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-xs">
                  <div>
                    <span className="text-zinc-500 block">Recipient</span>
                    <strong className="text-white">{order.shippingAddress?.fullName || 'Customer'}</strong>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">Total Remittance</span>
                    <strong className="text-[#a3e6b5] text-sm flex items-center">
                      <DollarSign className="w-3.5 h-3.5 -mr-0.5" />
                      {order.totalPrice}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Order Items list */}
              <div className="p-6 divide-y divide-[#222226]/60">
                {order.items.map((item, idx) => (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80'}
                        alt="Product"
                        className="w-12 h-16 object-cover rounded bg-[#18181b] border border-[#222226]"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wide">
                          {item.product?.name || 'Signature Item'}
                        </h4>
                        <div className="flex items-center gap-3 mt-1 text-[11px] text-zinc-400">
                          <span>Size: <strong className="text-white">{item.size}</strong></span>
                          <span>Color: <strong className="text-[#d4a373]">{item.color}</strong></span>
                          <span>Quantity: <strong className="text-white">{item.quantity}</strong></span>
                        </div>
                      </div>
                    </div>

                    <div className="text-xs font-bold text-[#a3e6b5]">
                      ${(item.price || item.product?.price || 150) * item.quantity}
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Footer destination */}
              <div className="px-6 py-4 bg-[#161619] border-t border-[#222226] flex items-center justify-between text-xs text-zinc-400">
                <div>
                  <span className="font-semibold text-zinc-300">Destination:</span> {order.shippingAddress?.address}, {order.shippingAddress?.city}, {order.shippingAddress?.country}
                </div>
                <div className="text-[11px] text-zinc-500 uppercase tracking-widest font-semibold">
                  Carrier: Zara Express Secure
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
