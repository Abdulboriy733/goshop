import React from 'react';
import { useStore } from '../store/useStore';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { isCartOpen, setIsCartOpen, cart, removeFromCart, updateCartQty, setActiveTab, user } = useStore();

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    if (!user) {
      alert("Please sign in to complete your checkout.");
      setActiveTab('auth');
    } else {
      setActiveTab('checkout');
    }
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity" 
        onClick={() => setIsCartOpen(false)}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#121214] border-l border-[#222226] text-white flex flex-col shadow-2xl">
          
          {/* Drawer Header */}
          <div className="px-6 py-6 bg-[#18181b] border-b border-[#222226] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="text-[#a3e6b5] w-5 h-5" />
              <h2 className="text-base font-bold uppercase tracking-wider">Shopping Bag</h2>
              <span className="bg-[#2e3d30] text-[#a3e6b5] text-xs font-semibold px-2 py-0.5 rounded-full">
                {cart.length} items
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="text-zinc-400 hover:text-white p-2 hover:bg-[#25252a] rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body / Cart Items */}
          <div className="flex-1 px-6 py-4 overflow-y-auto space-y-6 divide-y divide-[#222226]">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-16">
                <div className="w-16 h-16 rounded-full bg-[#1b1b1f] flex items-center justify-center text-zinc-600">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-zinc-300 font-medium tracking-wide">Your shopping bag is empty</p>
                  <p className="text-xs text-zinc-500 mt-1 max-w-xs">Explore our premium collection and discover your next signature piece.</p>
                </div>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setActiveTab('catalog');
                  }}
                  className="bg-[#2e3d30] text-[#a3e6b5] hover:bg-[#3e6b4e] hover:text-white text-xs uppercase tracking-wider px-6 py-2.5 rounded font-semibold transition-colors cursor-pointer"
                >
                  Explore Catalog
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.cartId} className="pt-6 first:pt-0 flex gap-4">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-28 object-cover rounded bg-[#18181b] border border-[#222226]"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-xs font-semibold text-white tracking-wide uppercase line-clamp-2">
                          {item.product.name}
                        </h3>
                        <button
                          onClick={() => removeFromCart(item.cartId)}
                          className="text-zinc-500 hover:text-red-400 transition-colors p-1 cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Variant details */}
                      <div className="flex items-center gap-3 mt-1 text-xs text-zinc-400 font-medium">
                        <span className="bg-[#1b1b1f] px-2 py-0.5 rounded border border-[#2a2a30]">
                          Size: <strong className="text-white">{item.size}</strong>
                        </span>
                        <span className="bg-[#1b1b1f] px-2 py-0.5 rounded border border-[#2a2a30]">
                          Color: <strong className="text-[#d4a373]">{item.color}</strong>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity Controller */}
                      <div className="flex items-center bg-[#1b1b1f] rounded border border-[#2e2e34]">
                        <button
                          onClick={() => updateCartQty(item.cartId, -1)}
                          className="p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                          title="Decrease"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQty(item.cartId, 1)}
                          className="p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                          title="Increase"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-[#a3e6b5]">
                        ${item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer */}
          {cart.length > 0 && (
            <div className="p-6 bg-[#18181b] border-t border-[#222226] space-y-4">
              <div className="space-y-1.5 text-xs text-zinc-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-white">${totalPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span className="text-[#a3e6b5] uppercase tracking-wider font-semibold">Complimentary</span>
                </div>
                <div className="pt-2 border-t border-[#2a2a30] flex justify-between text-sm text-white font-bold">
                  <span>Total</span>
                  <span className="text-[#a3e6b5] text-base">${totalPrice}</span>
                </div>
              </div>

              <button
                onClick={handleCheckoutClick}
                className="w-full bg-[#a3e6b5] hover:bg-[#8fd5a1] text-[#0e0e10] py-3.5 rounded-md font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg"
              >
                <span>Proceed To Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[10px] text-zinc-500 text-center tracking-wide uppercase">
                Secured by premium 256-bit encryption. Zara Studio aesthetic.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
