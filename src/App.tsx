import React, { useEffect } from 'react';
import { useStore } from './store/useStore';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';

import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetail } from './pages/ProductDetail';
import { Checkout } from './pages/Checkout';
import { Orders } from './pages/Orders';
import { Admin } from './pages/Admin';
import { Auth } from './pages/Auth';

export const App: React.FC = () => {
  const { activeTab, fetchProducts } = useStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'catalog':
        return <Catalog />;
      case 'product_detail':
        return <ProductDetail />;
      case 'checkout':
        return <Checkout />;
      case 'orders':
        return <Orders />;
      case 'admin':
        return <Admin />;
      case 'auth':
        return <Auth />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0e0e10] text-[#f4f4f5]">
      {/* Top Banner for ZIP Delivery & Self-Test Instructions */}
      <div className="bg-[#18181b] border-b border-[#2e3d30] py-2 px-4 text-center text-[11px] text-zinc-300 flex flex-wrap items-center justify-center gap-4">
        <span>🧥 <strong>GoShop Premium Platform</strong> — Standalone Preview & Ready-To-ZIP Backend/Frontend architecture.</span>
        <div className="flex items-center gap-3">
          <span className="bg-[#3e6b4e] text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
            Simulated Auth & Live API Ready
          </span>
        </div>
      </div>

      <Navbar />
      <CartDrawer />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full transition-opacity duration-300">
        {renderActiveTab()}
      </main>

      <Footer />
    </div>
  );
};

export default App;
