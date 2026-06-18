import React from 'react';
import { ShieldCheck, RefreshCw, Truck, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#121214] border-t border-[#222226] text-zinc-400 mt-20">
      {/* Brand value bar */}
      <div className="border-b border-[#222226] bg-[#161619]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-3">
              <Truck className="w-6 h-6 text-[#a3e6b5]" />
              <div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-white">Complimentary Delivery</h4>
                <p className="text-[11px] text-zinc-500 mt-0.5">On all premium orders over $150</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-3">
              <RefreshCw className="w-6 h-6 text-[#d4a373]" />
              <div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-white">30-Day Returns</h4>
                <p className="text-[11px] text-zinc-500 mt-0.5">Pre-paid labels included in box</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-[#a3e6b5]" />
              <div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-white">Artisan Quality</h4>
                <p className="text-[11px] text-zinc-500 mt-0.5">Sustainably sourced fabrics</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-3">
              <Clock className="w-6 h-6 text-[#d4a373]" />
              <div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-white">24/7 Concierge</h4>
                <p className="text-[11px] text-zinc-500 mt-0.5">Tailored styling assistance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <img src="/logo.svg" alt="GoShop Logo" className="h-10 w-auto object-contain" />
            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
              GoShop Studio represents the pinnacle of modern sartorial elegance. Clean lines, minimalist silhouettes, and premium artisan craft.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Collection</h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-white transition-colors">Autumn / Winter '26</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Minimalist Outerwear</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cashmere & Fine Wool</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Premium Calfskin Footwear</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Company</h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-white transition-colors">About Studio</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability Charter</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press & Lookbooks</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers & Talent</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Newsletter</h3>
            <p className="text-xs text-zinc-500 mb-3">Subscribe for exclusive access to private capsule drops.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter email address"
                className="bg-[#1b1b1f] text-xs text-white px-3 py-2 rounded-l border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5] w-full"
              />
              <button 
                onClick={() => alert("Thank you for subscribing to GoShop Studio private drops.")}
                className="bg-[#3e6b4e] hover:bg-[#4a7d5c] text-white px-4 py-2 text-xs uppercase font-bold tracking-wider rounded-r transition-colors cursor-pointer"
              >
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#222226] flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-600">
          <p>© 2026 GoShop Studio Premium. All rights reserved. Zara-Level E-Commerce.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-400">Terms of Service</a>
            <a href="#" className="hover:text-zinc-400">Cookie Preferences</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
