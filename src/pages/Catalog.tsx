import React from 'react';
import { useStore } from '../store/useStore';
import { Filters } from '../components/Filters';
import { ProductCard } from '../components/ProductCard';
import { PackageX } from 'lucide-react';

export const Catalog: React.FC = () => {
  const { filteredProducts, activeCategory, searchQuery } = useStore();

  const categoryTitles: Record<string, string> = {
    all: "Complete Collection",
    men: "Men's Sartorial Studio",
    women: "Women's Sartorial Studio",
    shoes: "Premium Calfskin Footwear"
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Catalog Title Section */}
      <div className="border-b border-[#222226] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] text-[#d4a373] uppercase tracking-widest font-bold">
            Catalog / {activeCategory.toUpperCase()}
          </span>
          <h1 className="text-3xl font-black text-white tracking-tight mt-1">
            {categoryTitles[activeCategory] || "Complete Collection"}
          </h1>
        </div>

        {searchQuery.trim() !== '' && (
          <div className="text-xs bg-[#18181b] px-3 py-1.5 rounded border border-[#2a2a30] text-zinc-300">
            Searching for: <span className="text-white font-bold">"{searchQuery}"</span>
          </div>
        )}
      </div>

      {/* Main Grid: Filters Sidebar + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-28">
            <Filters />
          </div>
        </div>

        {/* Products Display */}
        <div className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="bg-[#121214] border border-[#222226] rounded-xl p-16 text-center space-y-4">
              <div className="w-16 h-16 bg-[#18181b] rounded-full flex items-center justify-center mx-auto text-zinc-500">
                <PackageX className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-white uppercase tracking-wider">No matching pieces found</h3>
              <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                No items match your current filter selection. Try resetting your size, color, or category filters to explore the entire catalog.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
