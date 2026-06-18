import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { ShieldCheck, Truck, CreditCard, ArrowRight, ArrowLeft } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { cart, createOrder, setActiveTab, user } = useStore();

  const [fullName, setFullName] = useState(user ? user.name : '');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [isProcessing, setIsProcessing] = useState(false);

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !address || !city || !postalCode) {
      alert("Please fill in all mandatory shipping address fields.");
      return;
    }

    setIsProcessing(true);
    const success = await createOrder({
      fullName,
      address,
      city,
      postalCode,
      country
    }, paymentMethod);

    setIsProcessing(false);
    if (success) {
      setActiveTab('orders');
    } else {
      alert("Checkout failed. Please verify your bag items.");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="py-20 text-center space-y-4">
        <p className="text-zinc-400">Your shopping bag is empty. Please add items before checking out.</p>
        <button
          onClick={() => setActiveTab('catalog')}
          className="bg-[#2e3d30] text-[#a3e6b5] px-6 py-2 rounded text-xs uppercase font-bold"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-fade-in">
      <button
        onClick={() => setActiveTab('catalog')}
        className="flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Catalog</span>
      </button>

      <div className="border-b border-[#222226] pb-6">
        <h1 className="text-3xl font-black text-white tracking-tight">Secure Checkout</h1>
        <p className="text-xs text-zinc-400 mt-1">Zara Studio premium encrypted payment gateway</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Shipping Form */}
        <div className="lg:col-span-7 bg-[#121214] border border-[#222226] p-8 rounded-2xl space-y-8">
          <div className="flex items-center gap-3 text-white font-bold text-base border-b border-[#222226] pb-4">
            <Truck className="w-5 h-5 text-[#a3e6b5]" />
            <span>Delivery Specifications</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Eleanor Vance"
                className="w-full bg-[#1b1b1f] text-xs text-white p-3 rounded border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block">Street Address</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="452 Fifth Avenue, Apt 14B"
                className="w-full bg-[#1b1b1f] text-xs text-white p-3 rounded border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block">City</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="New York"
                  className="w-full bg-[#1b1b1f] text-xs text-white p-3 rounded border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block">Postal Code</label>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="10018"
                  className="w-full bg-[#1b1b1f] text-xs text-white p-3 rounded border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block">Country</label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#1b1b1f] text-xs text-white p-3 rounded border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5]"
              >
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Canada">Canada</option>
                <option value="France">France</option>
                <option value="Italy">Italy</option>
                <option value="Japan">Japan</option>
              </select>
            </div>

            {/* Payment Method Selection */}
            <div className="pt-6 border-t border-[#222226] space-y-4">
              <div className="flex items-center gap-3 text-white font-bold text-base">
                <CreditCard className="w-5 h-5 text-[#d4a373]" />
                <span>Payment Modality</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { id: 'Credit Card', label: 'Credit / Debit Card' },
                  { id: 'Apple Pay', label: 'Apple Pay / Google Pay' },
                ].map((pm) => (
                  <button
                    type="button"
                    key={pm.id}
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`p-4 rounded border text-xs font-bold text-center transition-all cursor-pointer ${
                      paymentMethod === pm.id
                        ? 'bg-[#8c6239] text-white border-[#d4a373]'
                        : 'bg-[#18181b] text-zinc-400 border-[#2a2a30] hover:text-white'
                    }`}
                  >
                    {pm.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-[#a3e6b5] hover:bg-[#8fd5a1] disabled:bg-zinc-700 text-[#0e0e10] py-4 rounded font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-3 transition-all cursor-pointer shadow-xl mt-8"
            >
              <span>{isProcessing ? 'Processing Transaction...' : `Confirm Order ($${totalPrice})`}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Order Summary Summary */}
        <div className="lg:col-span-5 bg-[#121214] border border-[#222226] p-8 rounded-2xl space-y-6 sticky top-28">
          <div className="flex items-center justify-between border-b border-[#222226] pb-4">
            <h3 className="text-base font-bold text-white uppercase tracking-wider">Bag Breakdown</h3>
            <span className="text-xs text-[#a3e6b5] font-bold">{cart.length} items</span>
          </div>

          <div className="space-y-4 max-h-96 overflow-y-auto divide-y divide-[#222226]">
            {cart.map((item) => (
              <div key={item.cartId} className="pt-4 first:pt-0 flex gap-4 items-start">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-16 h-20 object-cover rounded bg-[#18181b] border border-[#222226]"
                />
                <div className="flex-1">
                  <h4 className="text-xs font-bold text-white line-clamp-1">{item.product.name}</h4>
                  <div className="text-[11px] text-zinc-400 mt-0.5 space-x-2">
                    <span>Size: <strong className="text-white">{item.size}</strong></span>
                    <span>Color: <strong className="text-[#d4a373]">{item.color}</strong></span>
                    <span>Qty: <strong className="text-white">{item.quantity}</strong></span>
                  </div>
                  <div className="text-xs font-bold text-[#a3e6b5] mt-1">
                    ${item.price * item.quantity}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#222226] space-y-2 text-xs text-zinc-400">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-white font-semibold">${totalPrice}</span>
            </div>
            <div className="flex justify-between">
              <span>Insured Shipping</span>
              <span className="text-[#a3e6b5] font-semibold uppercase tracking-wider">Complimentary</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#2a2a30] text-sm text-white font-bold">
              <span>Grand Total</span>
              <span className="text-[#a3e6b5] text-lg">${totalPrice}</span>
            </div>
          </div>

          <div className="bg-[#18181b] p-4 rounded-lg border border-[#222226] flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#3e6b4e] mt-0.5" />
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Upon confirmation, your premium order is transmitted to our artisan warehouse. You will receive an SMS and email notification with tracking credentials.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
