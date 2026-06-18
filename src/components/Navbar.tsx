import React from 'react';
import { useStore } from '../store/useStore';
import { ShoppingBag, Search, User, LogOut, ShieldAlert } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    user, 
    cart, 
    activeTab, 
    setActiveTab, 
    setIsCartOpen, 
    logout,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setCategory
  } = useStore();

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleNavCategory = (cat: 'all' | 'men' | 'women' | 'shoes') => {
    setCategory(cat);
    if (activeTab !== 'catalog') {
      setActiveTab('catalog');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#121214]/90 backdrop-blur-md border-b border-[#222226] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-3 cursor-pointer group focus:outline-none"
            >
              <img src="/logo.svg" alt="GoShop Logo" className="h-11 w-auto object-contain" />
            </button>

            {/* Desktop Category Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {[
                { id: 'all', label: 'Collection' },
                { id: 'men', label: 'Men' },
                { id: 'women', label: 'Women' },
                { id: 'shoes', label: 'Footwear' },
              ].map((item) => {
                const isActive = activeTab === 'catalog' && activeCategory === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavCategory(item.id as any)}
                    className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors py-2 relative cursor-pointer ${
                      isActive ? 'text-[#a3e6b5]' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#a3e6b5] rounded-full animate-fade-in" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Section: Search, User, Cart */}
          <div className="flex items-center gap-4">
            {/* Search Bar */}
            <div className="relative hidden lg:block w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search collection..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'catalog') setActiveTab('catalog');
                }}
                className="w-full bg-[#1b1b1f] text-xs text-white placeholder-zinc-500 pl-9 pr-4 py-2.5 rounded-md border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5] transition-colors"
              />
            </div>

            {/* Admin Link */}
            {user?.isAdmin && (
              <button
                onClick={() => setActiveTab('admin')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded text-xs tracking-wider uppercase font-medium border transition-colors cursor-pointer ${
                  activeTab === 'admin' 
                    ? 'bg-[#3e6b4e] text-white border-[#a3e6b5]' 
                    : 'border-[#3e6b4e] text-[#a3e6b5] hover:bg-[#3e6b4e]/20'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Admin</span>
              </button>
            )}

            {/* Orders Link */}
            {user && (
              <button
                onClick={() => setActiveTab('orders')}
                className={`text-xs uppercase tracking-[0.1em] px-3 py-2 rounded font-medium transition-colors cursor-pointer ${
                  activeTab === 'orders' ? 'text-white bg-[#222226]' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Orders
              </button>
            )}

            {/* Auth Button */}
            {user ? (
              <div className="flex items-center gap-3 bg-[#18181b] px-3 py-1.5 rounded-lg border border-[#28282c]">
                <span className="text-xs text-zinc-300 font-medium hidden sm:inline max-w-[100px] truncate">
                  {user.name}
                </span>
                <button
                  onClick={logout}
                  title="Sign out"
                  className="text-zinc-400 hover:text-[#d4a373] transition-colors cursor-pointer p-1"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setActiveTab('auth')}
                className="flex items-center gap-2 bg-[#2e3d30] hover:bg-[#3e4d40] text-[#a3e6b5] border border-[#3e6b4e] px-4 py-2 rounded-md text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}

            {/* Shopping Bag Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-zinc-300 hover:text-white bg-[#1b1b1f] hover:bg-[#25252a] rounded-full border border-[#2a2a30] transition-colors cursor-pointer"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#a3e6b5] text-[#0e0e10] font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#121214] animate-fade-in">
                  {totalCartCount}
                </span>
              )}
            </button>

          </div>
        </div>

        {/* Mobile Search & Categories Sub-bar */}
        <div className="flex md:hidden items-center justify-between gap-2 pb-4 pt-1 border-t border-[#222226]">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-3.5 h-3.5" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab !== 'catalog') setActiveTab('catalog');
              }}
              className="w-full bg-[#1b1b1f] text-xs text-white placeholder-zinc-500 pl-8 pr-3 py-2 rounded border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5]"
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {[
              { id: 'all', label: 'All' },
              { id: 'men', label: 'Men' },
              { id: 'women', label: 'Women' },
              { id: 'shoes', label: 'Shoes' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => handleNavCategory(item.id as any)}
                className={`px-3 py-1 text-[11px] uppercase tracking-wider rounded font-medium whitespace-nowrap cursor-pointer ${
                  activeTab === 'catalog' && activeCategory === item.id
                    ? 'bg-[#3e6b4e] text-white'
                    : 'bg-[#18181b] text-zinc-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

      </div>
    </header>
  );
};
